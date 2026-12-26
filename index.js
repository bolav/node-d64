const D64lib = require('./d64');

const D64 = D64lib.read(process.argv[2]);

D64.print_directory()
const file_number = parseInt(process.argv[3]) - 1;
const fn = D64.files[file_number].filename;
const local_fn = fn.toLowerCase().replace(/[^a-z0-9]/g, '_') + '.prg';
console.log(`${fn} => ${local_fn}`);

const file_contents = D64.load(fn);

const fs = require('fs');
fs.writeFile(local_fn, file_contents, function (err) {
    if (err) {
        return console.log(err);
    }

    console.log("The file was saved!");
});
