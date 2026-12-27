const fs = require('fs');
fs.writeFileSync('/output/' + fs.readdirSync('/input')[0].replace('in', 'out'), fs.readFileSync('/input/' + fs.readdirSync('/input')[0]).map(b=>b^32*((b|32)>96&&(b|32)<123)));
