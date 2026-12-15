import * as babel from "@babel/core"
import babel_preset_env from "@babel/preset-env"
import babel_preset_typescript from "@babel/preset-typescript"
import babel_plugin_proposal_decorators from "@babel/plugin-proposal-decorators"
import babel_plugin_transform_class_properties from "@babel/plugin-transform-class-properties"
import babel_plugin_transform_object_rest_spread from "@babel/plugin-transform-object-rest-spread"
import babel_plugin_transform_optional_chaining from "@babel/plugin-transform-optional-chaining"
import metadata from "babel-plugin-transform-typescript-metadata"
import http from "node:http"

const babel_plugin_transform_typescript_metadata = metadata.default

async function transpile(filename, code) {
    const ext = filename.split(".").pop().toLowerCase()
    const plugins = [
        // NB: plugin-transform-typescript-metadata must go before
        //     plugin-proposal-decorators!
        babel_plugin_transform_typescript_metadata,
        // NB: plugin-proposal-decorators must go before
        //     plugin-transform-class-properties!
        [
            babel_plugin_proposal_decorators, {
            // Existing decorators and TypeScript metadata use legacy semantics.
            version: "legacy"
        }],
        babel_plugin_transform_class_properties,
        babel_plugin_transform_object_rest_spread,
        babel_plugin_transform_optional_chaining
    ]

    if (ext == "ts") {
        return babel.transformAsync(code, {
            filename: filename,
            targets: ">= 0%",
            presets: [
                babel_preset_typescript,
                [babel_preset_env, {modules: "commonjs"}]
            ],
            plugins: plugins,
            sourceMaps: "inline"
        })
    } else {
        return babel.transformAsync(code, {
            filename: filename,
            targets: ">= 0%",
            presets: [
                [babel_preset_env, {modules: "commonjs"}]
            ],
            plugins: plugins,
            sourceMaps: "inline"
        })
    }
}

const server = http.createServer(function(request, response) {
    if (request.method !== "POST") {
        response.writeHead(404)
        response.end()
        return
    }

    const chunks = []

    request.on("data", function(data) {
        chunks.push(data)
    })

    request.on("end", async function() {
        try {
            const input = JSON.parse(Buffer.concat(chunks))

            if (input.quit) {
                response.end()
                process.exit(0)
            }

            response.end(JSON.stringify({
                code: (await transpile(input.filename, input.code)).code
            }))
        } catch (err) {
            response.end(JSON.stringify({
                message: err.message,
                codeFrame: err.codeFrame
            }))
        }
    })
})

server.listen(0, "127.0.0.1", function() {
    process.stdout.write("port:" + server.address().port + "\n")
})
