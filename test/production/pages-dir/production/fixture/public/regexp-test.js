




var str1 = 'table football'
var regex1 = new RegExp('foo', 'y') 
regex1.lastIndex = 6

window.isSticky = regex1.sticky 
window.isMatch1 = regex1.test(str1) 
window.isMatch2 = regex1.test(str1) 
