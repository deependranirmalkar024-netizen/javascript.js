// //         // 1.STRING Method //

// let  myname = "DEEPENDRA" ;
// let surname = "NIRMALKAR"

// // console.log(myname.length());
// // console.log(myname.at(6));
// // console.log(myname.charAt(8));
// // console.log(myname.concat(surname));
// // console.log(myname.replace("DEEPENDRA","hello"));
// // console.log(myname.includes("A"))
// // console.log(myname.includes("M"))
// // console.log(myname.slice(0,5))
// // console.log(myname.slice(3,6))
// // console.log(surname.replace("NIRMALKAR","DEEPENDRA"));
// // console.log(myname.substring(1,5));
// // console.log(myname.toLowerCase());
// // console.log(myname.toUpperCase());
// // console.log(myname.toLowerCase());
// // console.log(surname.toUpperCase());
// // console.log(surname.toLowerCase());
// // console.log(surname.trim());
// // console.log(myname.repeat(4))
// // console.log(surname.repeat(6))
// // console.log(surname.split())
// // console.log(myname.isWellFormed())
// // console.log(myname.toWellFormed())
// // console.log(myname.concat(myname));
// console.log(myname.endsWith());
// console.log(myname.includes("F"))
// console.log(surname.localeCompare(myname));
// console.log(surname.charCodeAt(0));
// console.log(surname.charCodeAt(1));
// console.log(surname.charCodeAt(2));
// console.log(surname.charCodeAt(3));
// console.log(surname.charCodeAt(4));
// console.log(surname.codePointAt(0));
// onsole.log(surname.normalize());


// // 2. NUMBER Method //

// // let score = 35;
// // console.log(score +16 * 56/40);

// // let score2 = 50;
// // console.log(score2);

// // let x = 500;
// // let y = 40;
// // console.log(x*22);


// // %%%%%%  MATH LIBRARY %%%%%%%% //

//  let score = 4.6; ( all number given = 4)
//  console.log(Math.floor(score));

// console.log(Math.floor(4.6))
// console.log(Math.round(4.2))
// console.log(Math.ceil(4.2))


// // 3. BOLEAN method //

// // true = 1 ;
// // false = 0 ;




// %%%%%%%% IMP METHODS %%%%%%%%  //

// 4. Array METHODS  

 let arr = [1,2,3,4,5,6,7];
 arr.push(19);
 console.log(arr);

 let hero = ["Ironman","Spriderman","Thor","Superman"];
 hero.push();
 console.log(hero);

//  1. FOREACH METHOD

let emp = [

    {
        Sn: 1,
        Name: "Aman",
        Age: 25,
        City: "Durg",
        SalaryPerday: 2800,

    },


    {
        Sn: 2,
        Name: "Anurag",
        Age: 30,
        City: "Durg",
        SalaryPerday: 2500,

    },

    {
        Sn: 3,
        Name: "Amit",
        Age: 23,
        City: "Durg",
        SalaryPerday: 2700,

    },

    {
        Sn: 4,
        Name: "Rohan",
        Age: 22,
        City: "Durg",
        SalaryPerday: 2800,

    },
    {
        Sn: 5,
        Name: "Aakash",
        Age: 22,
        City: "Durg",
        SalaryPerday: 2800,

    },
    {
        Sn: 6,
        Name: "Anurag",
        Age: 22,
        City: "Durg",
        SalaryPerday: 2800,

    },
    {
        Sn: 7,
        Name: "Vikash",
        Age: 22,
        City: "Durg",
        SalaryPerday: 2800,

    },


];

// // emp.forEach((val) => console.log(val.Age));

//  let result4 = emp.map ((val) => val.Sn );
//  console.log(result4);

// let result = emp.filter((val)=> {
//     console.log(val.SalaryPerday)
// });

let data = [
    {
        "id": 1,
        "title": "Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops",
        "price": 109.95,
        "description": "Your perfect pack for everyday use and walks in the forest. Stash your laptop (up to 15 inches) in the padded sleeve, your everyday",
        "category": "men's clothing",
        "image": "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_t.png",
        "rating": {
            "rate": 3.9,
            "count": 120
        }
    },
    {
        "id": 2,
        "title": "Mens Casual Premium Slim Fit T-Shirts ",
        "price": 22.3,
        "description": "Slim-fitting style, contrast raglan long sleeve, three-button henley placket, light weight & soft fabric for breathable and comfortable wearing. And Solid stitched shirts with round neck made for durability and a great fit for casual fashion wear and diehard baseball fans. The Henley style round neckline includes a three-button placket.",
        "category": "men's clothing",
        "image": "https://fakestoreapi.com/img/71-3HjGNDUL._AC_SY879._SX._UX._SY._UY_t.png",
        "rating": {
            "rate": 4.1,
            "count": 259
        }
    },
    {
        "id": 3,
        "title": "Mens Cotton Jacket",
        "price": 55.99,
        "description": "great outerwear jackets for Spring/Autumn/Winter, suitable for many occasions, such as working, hiking, camping, mountain/rock climbing, cycling, traveling or other outdoors. Good gift choice for you or your family member. A warm hearted love to Father, husband or son in this thanksgiving or Christmas Day.",
        "category": "men's clothing",
        "image": "https://fakestoreapi.com/img/71li-ujtlUL._AC_UX679_t.png",
        "rating": {
            "rate": 4.7,
            "count": 500
        }
    },
    {
        "id": 4,
        "title": "Mens Casual Slim Fit",
        "price": 15.99,
        "description": "The color could be slightly different between on the screen and in practice. / Please note that body builds vary by person, therefore, detailed size information should be reviewed below on the product description.",
        "category": "men's clothing",
        "image": "https://fakestoreapi.com/img/71YXzeOuslL._AC_UY879_t.png",
        "rating": {
            "rate": 2.1,
            "count": 430
        }
    },
    {
        "id": 5,
        "title": "John Hardy Women's Legends Naga Gold & Silver Dragon Station Chain Bracelet",
        "price": 695,
        "description": "From our Legends Collection, the Naga was inspired by the mythical water dragon that protects the ocean's pearl. Wear facing inward to be bestowed with love and abundance, or outward for protection.",
        "category": "jewelery",
        "image": "https://fakestoreapi.com/img/71pWzhdJNwL._AC_UL640_QL65_ML3_t.png",
        "rating": {
            "rate": 4.6,
            "count": 400
        }
    },
    {
        "id": 6,
        "title": "Solid Gold Petite Micropave ",
        "price": 168,
        "description": "Satisfaction Guaranteed. Return or exchange any order within 30 days.Designed and sold by Hafeez Center in the United States. Satisfaction Guaranteed. Return or exchange any order within 30 days.",
        "category": "jewelery",
        "image": "https://fakestoreapi.com/img/61sbMiUnoGL._AC_UL640_QL65_ML3_t.png",
        "rating": {
            "rate": 3.9,
            "count": 70
        }
    },
    {
        "id": 7,
        "title": "White Gold Plated Princess",
        "price": 9.99,
        "description": "Classic Created Wedding Engagement Solitaire Diamond Promise Ring for Her. Gifts to spoil your love more for Engagement, Wedding, Anniversary, Valentine's Day...",
        "category": "jewelery",
        "image": "https://fakestoreapi.com/img/71YAIFU48IL._AC_UL640_QL65_ML3_t.png",
        "rating": {
            "rate": 3,
            "count": 400
        }
    },
    {
        "id": 8,
        "title": "Pierced Owl Rose Gold Plated Stainless Steel Double",
        "price": 10.99,
        "description": "Rose Gold Plated Double Flared Tunnel Plug Earrings. Made of 316L Stainless Steel",
        "category": "jewelery",
        "image": "https://fakestoreapi.com/img/51UDEzMJVpL._AC_UL640_QL65_ML3_t.png",
        "rating": {
            "rate": 1.9,
            "count": 100
        }
    },
    {
        "id": 9,
        "title": "WD 2TB Elements Portable External Hard Drive - USB 3.0 ",
        "price": 64,
        "description": "USB 3.0 and USB 2.0 Compatibility Fast data transfers Improve PC Performance High Capacity; Compatibility Formatted NTFS for Windows 10, Windows 8.1, Windows 7; Reformatting may be required for other operating systems; Compatibility may vary depending on user’s hardware configuration and operating system",
        "category": "electronics",
        "image": "https://fakestoreapi.com/img/61IBBVJvSDL._AC_SY879_t.png",
        "rating": {
            "rate": 3.3,
            "count": 203
        }
    },
    {
        "id": 10,
        "title": "SanDisk SSD PLUS 1TB Internal SSD - SATA III 6 Gb/s",
        "price": 109,
        "description": "Easy upgrade for faster boot up, shutdown, application load and response (As compared to 5400 RPM SATA 2.5” hard drive; Based on published specifications and internal benchmarking tests using PCMark vantage scores) Boosts burst write performance, making it ideal for typical PC workloads The perfect balance of performance and reliability Read/write speeds of up to 535MB/s/450MB/s (Based on internal testing; Performance may vary depending upon drive capacity, host device, OS and application.)",
        "category": "electronics",
        "image": "https://fakestoreapi.com/img/61U7T1koQqL._AC_SX679_t.png",
        "rating": {
            "rate": 2.9,
            "count": 470
        }
    },
    {
        "id": 11,
        "title": "Silicon Power 256GB SSD 3D NAND A55 SLC Cache Performance Boost SATA III 2.5",
        "price": 109,
        "description": "3D NAND flash are applied to deliver high transfer speeds Remarkable transfer speeds that enable faster bootup and improved overall system performance. The advanced SLC Cache Technology allows performance boost and longer lifespan 7mm slim design suitable for Ultrabooks and Ultra-slim notebooks. Supports TRIM command, Garbage Collection technology, RAID, and ECC (Error Checking & Correction) to provide the optimized performance and enhanced reliability.",
        "category": "electronics",
        "image": "https://fakestoreapi.com/img/71kWymZ+c+L._AC_SX679_t.png",
        "rating": {
            "rate": 4.8,
            "count": 319
        }
    },
    {
        "id": 12,
        "title": "WD 4TB Gaming Drive Works with Playstation 4 Portable External Hard Drive",
        "price": 114,
        "description": "Expand your PS4 gaming experience, Play anywhere Fast and easy, setup Sleek design with high capacity, 3-year manufacturer's limited warranty",
        "category": "electronics",
        "image": "https://fakestoreapi.com/img/61mtL65D4cL._AC_SX679_t.png",
        "rating": {
            "rate": 4.8,
            "count": 400
        }
    },
    {
        "id": 13,
        "title": "Acer SB220Q bi 21.5 inches Full HD (1920 x 1080) IPS Ultra-Thin",
        "price": 599,
        "description": "21. 5 inches Full HD (1920 x 1080) widescreen IPS display And Radeon free Sync technology. No compatibility for VESA Mount Refresh Rate: 75Hz - Using HDMI port Zero-frame design | ultra-thin | 4ms response time | IPS panel Aspect ratio - 16: 9. Color Supported - 16. 7 million colors. Brightness - 250 nit Tilt angle -5 degree to 15 degree. Horizontal viewing angle-178 degree. Vertical viewing angle-178 degree 75 hertz",
        "category": "electronics",
        "image": "https://fakestoreapi.com/img/81QpkIctqPL._AC_SX679_t.png",
        "rating": {
            "rate": 2.9,
            "count": 250
        }
    },
    {
        "id": 14,
        "title": "Samsung 49-Inch CHG90 144Hz Curved Gaming Monitor (LC49HG90DMNXZA) – Super Ultrawide Screen QLED ",
        "price": 999.99,
        "description": "49 INCH SUPER ULTRAWIDE 32:9 CURVED GAMING MONITOR with dual 27 inch screen side by side QUANTUM DOT (QLED) TECHNOLOGY, HDR support and factory calibration provides stunningly realistic and accurate color and contrast 144HZ HIGH REFRESH RATE and 1ms ultra fast response time work to eliminate motion blur, ghosting, and reduce input lag",
        "category": "electronics",
        "image": "https://fakestoreapi.com/img/81Zt42ioCgL._AC_SX679_t.png",
        "rating": {
            "rate": 2.2,
            "count": 140
        }
    },
    {
        "id": 15,
        "title": "BIYLACLESEN Women's 3-in-1 Snowboard Jacket Winter Coats",
        "price": 56.99,
        "description": "Note:The Jackets is US standard size, Please choose size as your usual wear Material: 100% Polyester; Detachable Liner Fabric: Warm Fleece. Detachable Functional Liner: Skin Friendly, Lightweigt and Warm.Stand Collar Liner jacket, keep you warm in cold weather. Zippered Pockets: 2 Zippered Hand Pockets, 2 Zippered Pockets on Chest (enough to keep cards or keys)and 1 Hidden Pocket Inside.Zippered Hand Pockets and Hidden Pocket keep your things secure. Humanized Design: Adjustable and Detachable Hood and Adjustable cuff to prevent the wind and water,for a comfortable fit. 3 in 1 Detachable Design provide more convenience, you can separate the coat and inner as needed, or wear it together. It is suitable for different season and help you adapt to different climates",
        "category": "women's clothing",
        "image": "https://fakestoreapi.com/img/51Y5NI-I5jL._AC_UX679_t.png",
        "rating": {
            "rate": 2.6,
            "count": 235
        }
    },
];



// //  1. foreach (return nai deta)

data.forEach((val) => console.log(val.id));

// // 2. map 

let result = data.map((val) => val.category);
console.log(result);

// // 3. filter

let result1 = data.filter((val) => {
    console.log(val.price )
});

// // 4. Reduce 

// acc = accumulator
// current value

let myarry = [1,2,3,4,5,6,7,8];

let totalvalue =  myarry.reduce((acc,curval) => { 
    console.log(`Value of Acc : ${acc} || value of curval : ${curval}`);
    return acc + curval ;
});

// console.log(totalvalue);

// let myarry1 = [100,200,300,400];
// let totalvalue1 = myarry1.reduce((acc,curval) => {
//     console.log(`Value of acc :${acc} , curval : ${curval}`);
//     return acc + curval ;

// }); 
// console.log(totalvalue1);














