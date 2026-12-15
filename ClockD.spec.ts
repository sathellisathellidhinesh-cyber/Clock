import{test} from '@playwright/test'

test('Session timeout test', async ({page})=>{
    await page.clock.install()
    await page.goto("https://wet-boew.github.io/v4.0-ci/demos/session-timeout/session-timeout-en.html")
   // await page.clock.runFor(31000)
    await page.clock.pauseAt("2026-12-15T16:59:00")
    //await page.clock.fastForward('00:30')
    //await page.getByRole("button",{name:"Continue session"}).click()
    const pause = await page.evaluate(()=>{
        return new Date().toString()
    })
    console.log(pause)
    await page.clock.resume()
    console.log(await page.evaluate(()=>new Date().toString()))
    

})