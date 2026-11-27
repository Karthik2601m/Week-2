let browser = "Chrome";
function checkBrowserversion(callback)
{
    setTimeout(() => {

        callback(browser)
        
    }, 2000); //delay
}
function browserversion(browser)
{
    console.log("Browser version using callback is", browser);
    
}
checkBrowserversion(browserversion)