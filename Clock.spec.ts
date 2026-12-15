import { test,expect } from '@playwright/test'

test('Clock-Test',async({page})=>{
    await page.clock.install()
    await page.goto("https://wet-boew.github.io/v4.0-ci/demos/session-timeout/session-timeout-en.html")
    await page.clock.pauseAt("2026-12-10T20:37:00")
    const pause= await page.evaluate(()=>{
        return new Date().toString()
    })
    console.log(pause)
    await page.clock.runFor(31000)
    console.log(await page.evaluate(()=>new Date().toString()))
    await page.clock.resume()
    console.log(await page.evaluate(()=>new Date().toString()))




})