// const http = require("http")
// const app = http.createServer((req, res) => {
//   if (req.method === "GET" && req.url === "/firdavs") {
//     res.end(`
//             <h1>First Name: Firdavs</h1>
//             <h1>Age: 20</h1>
//             <h1>Last Name: Boboyev</h1>
//             `)
//   }
// })

// app.listen(3000, () => {
//   console.log("Server is running at 3000");

// })

// const fs = require('fs');

// fs.mkdir('src/components/nav/navbar', { recursive: true }, (err) => {
//   if (err) throw err;
//   console.log("Navbar yaratildi");
// });

// fs.mkdir('src/components/nav/navbarmenu', { recursive: true }, (err) => {
//   if (err) throw err;
//   console.log("Navbarmenu yaratildi");
// });

// fs.mkdir('src/components/nav/navbarsearch', { recursive: true }, (err) => {
//   if (err) throw err;
//   console.log("Navbarsearch yaratildi");
// });


// 1
// const path = require('path');
// const part1 = '/home';
// const part2 = 'user';
// const part3 = 'documents';
// const fileName = 'notes.txt';
// const fullPath = path.join(part1, part2, part3, fileName);
// console.log(fullPath);

// 2
// const path = require('path');
// const files = ['document.pdf', 'photo.jpeg', 'archive.zip'];
// files.forEach(file => {
//   const extension = path.extname(file);
//   console.log(extension);
// });

// 3
// const path = require('path');
// const originalPath = 'D:/movies/horror/movie.mkv';
// let pathObjects = path.parse(originalPath);
// const newPath = originalPath.replace(/^D:/, 'E:');
// console.log(newPath);

// 4
// const os = require('os');
// const userInfo = os.userInfo();
// console.log(`Foydalanuvchi: ${userInfo.username}`);
// console.log(`Home katalogi: ${userInfo.homedir}`);

// 5
// const os = require('os');
// const interfaces = os.networkInterfaces();
// for (const interfaceName in interfaces) {
//   const details = interfaces[interfaceName];

//   details.forEach(info => {
//     if (info.family === 'IPv4') {
//       console.log(`Interfeys: ${interfaceName}, IP: ${info.address}, MAC: ${info.mac}`);
//     }
//   });
// }