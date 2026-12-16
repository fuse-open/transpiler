#!/usr/bin/env node
import("../server.min.js").catch(err => {
    console.error(err)
    process.exitCode = 1
})
