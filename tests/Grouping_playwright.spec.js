import { test, expect } from '@playwright/test';
//Group 1
test.describe('Login Test',()=>{
    test("Test", async({page})=>{
        console.log("This is a Test")
    })

        test("Test 1", async({page})=>{
        console.log("This is a Test 1")
    })
        test("Test 2", async({page})=>{
        console.log("This is a Test 2")
    })
        test("Test 3", async({page})=>{
        console.log("This is a Test 3")
    })
});
//Group 2

// test.describe('Product Test',()=>{
//     test.describe.configure({ mode: 'serial' });
//     test("product test", async({page})=>{
//         console.log("This is a product test")
//     })

//         test("product test 1", async({page})=>{
//         console.log("This is a product test 1")
//     })
//         test("product test 2", async({page})=>{
//         console.log("This is a product test 2")
//     })
//         test("product test 3", async({page})=>{
//         console.log("This is a product test 3")
//     })
// });

