
let url="style.css"; //5.1,2
function BackgroundTheme() {
   if (url=="style2.css") {
	   url = "style.css";
    document.querySelector('link').setAttribute('href', url);
   } else {
	   url = "style2.css";
    document.querySelector('link').setAttribute('href', url);
} }