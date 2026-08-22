// literal
let companyName="  Testleaf" // 90% --> 
console.log(typeof companyName) //string
let objCompanyName = new String("Testleaf") // 10% -->
console.log(typeof objCompanyName) //object
// string --> collection of characters
// objCompanyName===companyName --> false
if(objCompanyName.includes(companyName)){
console.log("both the values are same");
}else{
console.log("not same");
}
console.log(companyName.length);
console.log(companyName.trim().length);
console.log(companyName.indexOf("e"));//position of the first occurrence of a specified value in a string
let normalized =companyName.trim().toLowerCase() 
console.log(normalized.length,normalized)  
console.log(normalized.charAt(7))
//"testleaf" → last 3 characters = "eaf"
console.log(normalized.slice(-3))//-3 means “start 3 characters from the end.” can take negative indices.
console.log(normalized.substring(-3))//does not accept negative indices.If you pass a negative number, it is treated as 0.
//So substring(-3) → substring(0) → returns the entire string.
//Key takeaway
//slice(-3) → works with negatives, gives "eaf".
//substring(-3) → ignores negatives, treats them as 0, so you get the whole string.
let statement="Testleaf has the best user rating as 4.8 in google"
let splittedStatement =statement.split(' ')
splittedStatement.splice(7,1,"4.9")
console.log(splittedStatement);
let formattedValue =splittedStatement.join(" ")
console.log(formattedValue);
console.log(formattedValue.replace("user","google"));