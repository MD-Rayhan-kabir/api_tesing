import{ By, Key, Builder, Browser } from "selenium-webdriver";

async function testRun(){
    const driver = await new Builder().forBrowser(Browser.CHROME).build();
      await driver.manage().window().maximize();
 await driver.get("https://demo.evershop.io/");
   await driver.findElement(By.xpath("//a[@class='search-icon']")).click();
   await driver.findElement(By.xpath("//input[@placeholder='Search']")).sendKeys("Nike zoom fly");
 await driver.findElement(By.xpath("//input[@placeholder='Search']")).sendKeys(Key.ENTER);
await driver.findElement(By.xpath("//a[contains(@href, 'nike-zoom-fly-161')]")).click();
await driver.findElement(By.xpath("//a[text()='S']")).click();
await driver.sleep(1000);
await driver.findElement(By.xpath("//a[text()='Blue']")).click();
await driver.sleep(1000);
await driver.findElement(By.name("qty")).clear();
await driver.findElement(By.name("qty")).sendKeys(2);
await driver.findElement(By.xpath("//span[contains(text(),'ADD TO CART')]")).click();
const viewCart = "//a[contains(text(),'VIEW CART')]";
 await driver.sleep(2000);
await driver.findElement(By.xpath(viewCart)).click();

// await driver.findElement(By.xpath("//button[1]")).click();
// await driver.sleep(1000);
// clear
await driver.findElement(By.xpath("//span[contains(text(),'CHECKOUT')]")).click();
 await driver.sleep(2000);


   await driver.findElement(By.xpath("//input[@placeholder='Email']")).sendKeys("rayhan@gmail.com");
 await driver.findElement(By.xpath("//span[contains(text(),'Continue to shipping')]")).click();

// await driver.quit();
  //  await driver.sleep(1000);
    await driver.close();

} 
testRun();