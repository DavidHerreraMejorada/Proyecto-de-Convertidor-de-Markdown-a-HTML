const markdownInput = document.getElementById('markdown-input');
const htmlOutput = document.getElementById('html-output');
const preview = document.getElementById('preview');

const arrOfRules = [{
  regex: /^[ \t]*######[ \t](.+$)/gm, replace: "<h6>$1</h6>"
}, {
  regex: /^[ \t]*#####[ \t](.+$)/gm, replace: "<h5>$1</h5>"
}, {
  regex: /^[ \t]*####[ \t](.+$)/gm, replace: "<h4>$1</h4>"
}, {
  regex: /^[ \t]*###[ \t](.+$)/gm, replace: "<h3>$1</h3>"
}, {
  regex: /^[ \t]*##[ \t](.+$)/gm, replace: "<h2>$1</h2>"
}, {
  regex: /^[ \t]*#[ \t](.+$)/gm, replace: "<h1>$1</h1>"
}, {
  regex: /(?<=\n|^)---(?=\n|$)/, replace: "<hr>"
}, {
  regex: /((?:\*|_){2})(.*?)\1/g, replace: "<strong>$2</strong>"
}, {
  regex: /(\*|_)(.*?)\1/g, replace: "<em>$2</em>"
}, {
  regex: /!\[\s*(.*?)\s*\]\(\s*(.*?)\s*\)/g, replace: '<img alt="$1" src="$2">'
}, {
  regex: /\[(.*?)\]\(\s*(.*?)\s*\)/g, replace: '<a href="$2">$1</a>'
}, {
  regex: /^[ \t]*> ([^\n]+?)$/gm, replace: '<blockquote>$1</blockquote>\n'
}, {
  regex: /(?<=<blockquote>)(.+?)<\/blockquote>\n\n^([^<\n]+?)$/gm, replace: '$1 $2</blockquote>\n'
}, {
  regex: /(?:^[-*+]\s+.*?$\n)+\s*?/gm, replace: "<ul>\n$&</ul>"
}, {
  regex: /(?:^\d*\.\s+?\w.*?$\n)+\s*?/gm, replace: "<ol>\n$&</ol>"
}, {
  regex: /^[-*+]\s+(.*?$)\n/gm, replace: "<li>$1</li>\n"
}, {
  regex: /^\d*\.\s+?(.*?$)\n/gm, replace: "<li>$1</li>\n"
}, {
  regex: /^([^<>\s][\s\S]*?)(?=\n\s*$)/gm, replace: "<p>$1</p>"
}, {
  regex: /^\w*?(?:<strong>|<em>).+(?:<\/strong>|<\/em>)\s*\w*?[ \t]*$/gm, replace: "<p>$&</p>"
}];


markdownInput.addEventListener('input', () => {
    const convertedHtml = convertMarkdownToHtml(markdownInput.value);
    htmlOutput.textContent = convertedHtml; 
    preview.innerHTML = convertedHtml;
})


function convertMarkdownToHtml(markdownText) {
    let html = markdownText;
    arrOfRules.forEach(rule => {
         html = html.replace(rule.regex, rule.replace);  
    })
    return html;
}


