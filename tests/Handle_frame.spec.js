import { test, expect } from '@playwright/test';
test("Navigate the link", async({page})=>{
    await page.goto('https://ui.vision/demo/webtest/frames/');
    // total frame
    const allFrames = page.frames();
    console.log("Numbers of frame : ", allFrames.length);

    const inputbox= await page.frameLocator("frame[src='frame_1.html']").locator('xpath=//input[@name="mytext1"]')
    await inputbox.fill("Hello Raja")
    await page.waitForTimeout(5000)

    const inputbox4 = await page.frameLocator('frame[src="frame_4.html"]').locator('xpath=//input[@name="mytext4"]')
    await inputbox4.fill("Hello Tikku");
      await page.waitForTimeout(5000)

    //   const frame3 = await page.frameLocator('frame[src="frame_3.html"]')
    const frame3 = await page.frame({url:"https://ui.vision/demo/webtest/frames/frame_3"})
  
     

      const childFrame = await frame3.childFrames()
      console.log("Numbers of child frams: ", childFrame.length)
        await frame3.locator('xpath=//input[@name="mytext3"]').fill("Hello Satyam")
    
       await page.waitForTimeout(5000)
       await childFrame[0].locator('//*[@class="vd3tt"]').nth(0).check()
       await page.waitForTimeout(5000)


    

})