const zlib = require('zlib');
const input = 'Hello, World';
zlib.gzip(input,(err, compressedData)=>{
    if(err){
        console.error('Error compressed data: ',err);
        return;
    }
    zlib.gunzip(compressedData,(err, decompressedData)=>{
        if(err){
            console.error('Error decompressed data',err);
            return;
        }
        console.log('decompressed data',decompressedData.toString());
    });
});