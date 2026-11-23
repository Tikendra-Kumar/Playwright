import {test,expect} from '@playwright/test';

test("static dropdown", async({page})=>{
    
    await page.goto("https://testautomationpractice.blogspot.com/")

    const heading=await page.locator('//*[@name="BookTable"]//tbody//tr//th').count()
    console.log("total heading of static table is: ",heading)

    //count rows
    const rows=await page.locator('//*[@name="BookTable"]//tbody//tr').count()
     console.log("total rows of static table is: ",rows)


    const cols=await page.locator('//*[@name="BookTable"]//tbody//tr//th').count()
     console.log("total cols of static table is: ",cols)

    //fetching all content of the table

 

       let arr=await page.locator('//*[@name="BookTable"]//tbody//tr//td').allTextContents()
        


     console.log(arr)
    })