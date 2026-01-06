//  COLOR PALETTE
const Colors = {
    PRIMARY: "#6A11CB",
    SECONDARY: "#2575FC",
    ACCENT: "#00B09B",
    WARNING: "#FFD216",
    DANGER: "#FF4D6D",
    DARK: "#121212",
    LIGHT: "#F8F9FA",
    GRADIENT: "linear-gradient(135deg, #6A11CB 0%, #2575FC 100%)",
    GRADIENT_DARK: "linear-gradient(135deg, #2D1B69 0%, #1E3C72 100%)"
};

//  ANIMATIONS
class Animator {
    static fadeIn(element, duration = 600) {
        element.style.opacity = '0';
        element.style.transition = `opacity ${duration}ms ease-in-out`;
        setTimeout(() => element.style.opacity = '1', 10);
    }
    
    static slideUp(element, duration = 500) {
        element.style.transform = 'translateY(30px)';
        element.style.opacity = '0';
        element.style.transition = `transform ${duration}ms ease-out, opacity ${duration}ms ease-out`;
        setTimeout(() => {
            element.style.transform = 'translateY(0)';
            element.style.opacity = '1';
        }, 10);
    }
}

// BODY
document.body.style.margin = "0";
document.body.style.fontFamily = "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif";
document.body.style.background = Colors.DARK;
document.body.style.color = Colors.LIGHT;
document.body.style.minHeight = "100vh";

// HEADER 
const header = document.createElement("div");
header.style.background = Colors.GRADIENT_DARK;
header.style.color = "white";
header.style.padding = "15px 30px";
header.style.display = "flex";
header.style.alignItems = "center";
header.style.position = "sticky";
header.style.top = "0";
header.style.zIndex = "1000";
header.style.boxShadow = "0 4px 20px rgba(0,0,0,0.3)";

//  Hamburger Menu Button
const menuBtn = document.createElement("button");
menuBtn.innerHTML = "☰";
menuBtn.style.fontSize = "28px";
menuBtn.style.cursor = "pointer";
menuBtn.style.background = "transparent";
menuBtn.style.color = "white";
menuBtn.style.border = "none";
menuBtn.style.marginRight = "20px";

// Title
const title = document.createElement("h2");
title.innerHTML = " <span style='background:" + Colors.GRADIENT + "; -webkit-background-clip: text; -webkit-text-fill-color: transparent;'>Abdishakur JavaScript</span> Final Assignment";
title.style.margin = "0";
title.style.fontSize = "1.8rem";

// Top Navigation
const topMenu = document.createElement("div");
topMenu.style.display = "flex";
topMenu.style.gap = "30px";
topMenu.style.justifyContent = "center";
topMenu.style.flex = "1";

const topPages = ["Home", "Service", "About", "Contact"];
topPages.forEach(page => {
    const link = document.createElement("span");
    link.innerText = page.toUpperCase();
    link.style.cursor = "pointer";
    link.style.color = "white";
    link.style.fontWeight = "bold";
    link.style.padding = "8px 16px";
    link.style.borderRadius = "25px";
    
    link.onmouseenter = () => {
        link.style.background = Colors.PRIMARY;
        link.style.transform = "translateY(-2px)";
    };
    link.onmouseleave = () => {
        link.style.background = "transparent";
        link.style.transform = "translateY(0)";
    };
    
    link.onclick = () => showPage(page);
    topMenu.appendChild(link);
});

header.append(menuBtn, title, topMenu);
document.body.appendChild(header);

//SIDE MENU
const menu = document.createElement("div");
menu.style.position = "fixed";
menu.style.top = "0";
menu.style.left = "-280px";
menu.style.width = "250px";
menu.style.height = "100%";
menu.style.background = Colors.GRADIENT_DARK;
menu.style.color = "white";
menu.style.paddingTop = "80px";
menu.style.transition = "0.4s";
menu.style.boxShadow = "5px 0 25px rgba(0,0,0,0.5)";
menu.style.zIndex = "999";
document.body.appendChild(menu);

["🏠 Home", "⚙️ Service", "👤 About", "📞 Contact"].forEach(pageText => {
    const item = document.createElement("div");
    item.innerText = pageText;
    item.style.padding = "18px 25px";
    item.style.cursor = "pointer";
    item.style.borderBottom = "1px solid rgba(255,255,255,0.1)";
    
    item.onmouseenter = () => {
        item.style.background = "rgba(106, 17, 203, 0.2)";
        item.style.paddingLeft = "35px";
        item.style.color = Colors.WARNING;
    };
    item.onmouseleave = () => {
        item.style.background = "transparent";
        item.style.paddingLeft = "25px";
        item.style.color = "white";
    };
    
    item.onclick = () => {
        const page = pageText.replace(/[🏠⚙️👤📞]/g, '').trim();
        showPage(page);
        menu.style.left = "-280px";
        menuOpen = false;
    };
    menu.appendChild(item);
});

// MAIN CONTENT
const main = document.createElement("div");
main.style.padding = "30px 20px";
main.style.maxWidth = "1200px";
main.style.margin = "0 auto";
main.style.minHeight = "calc(100vh - 160px)";
document.body.appendChild(main);

//FOOTER
const footer = document.createElement("div");
footer.innerHTML = `
    <div style="text-align: center; padding: 20px; background: ${Colors.GRADIENT_DARK}; color: white; margin-top: 40px;">
        <h3 style="margin: 0 0 10px 0;">Prepared by Abdishakur Ibrahim</h3>
        <p style="margin: 5px 0;">ID: C6240350 | Class: CNS242</p>
        <p style="margin: 5px 0;">JavaScript Final Assignment</p>
        <p style="margin: 5px 0;">Jamhuriya University</p>
        <div style="margin-top: 15px;">
            <span style="color: ${Colors.WARNING};">© ${new Date().getFullYear()} All rights reserved</span>
        </div>
    </div>
`;
document.body.appendChild(footer);

// PAGE FUNCTION
function showPage(page) {
    main.innerHTML = "";
    Animator.fadeIn(main);
    
    // Page Header
    const pageHeader = document.createElement("div");
    pageHeader.style.textAlign = "center";
    pageHeader.style.marginBottom = "40px";
    
    const h = document.createElement("h1");
    h.innerText = page;
    h.style.background = Colors.GRADIENT;
    h.style.webkitBackgroundClip = "text";
    h.style.webkitTextFillColor = "transparent";
    h.style.display = "inline-block";
    h.style.fontSize = "2.8rem";
    h.style.marginBottom = "10px";
    
    const underline = document.createElement("div");
    underline.style.width = "80px";
    underline.style.height = "4px";
    underline.style.background = Colors.ACCENT;
    underline.style.margin = "0 auto";
    underline.style.borderRadius = "2px";
    
    pageHeader.append(h, underline);
    main.appendChild(pageHeader);
    
    //HOME PAGE
    if (page === "Home") {
        const welcomeCard = document.createElement("div");
        welcomeCard.style.background = Colors.GRADIENT;
        welcomeCard.style.padding = "40px";
        welcomeCard.style.borderRadius = "20px";
        welcomeCard.style.marginBottom = "40px";
        welcomeCard.style.boxShadow = "0 10px 30px rgba(0,0,0,0.3)";
        welcomeCard.style.color = "white";
        welcomeCard.style.textAlign = "center";
        
        const welcomeText = document.createElement("h2");
        welcomeText.innerText = " Welcome to My JavaScript Final Assignment!";
        welcomeText.style.marginBottom = "20px";
        
        const description = document.createElement("p");
        description.innerHTML = `
            This website demonstrates <strong>JavaScript concepts</strong> from <strong>Chapters 7, 8, and 9</strong>.<br>
            Click on <strong>Service</strong> to explore all chapters with examples!
        `;
        description.style.fontSize = "1.2rem";
        description.style.lineHeight = "1.6";
        description.style.opacity = "0.9";
        
        welcomeCard.append(welcomeText, description);
        main.appendChild(welcomeCard);
        
        // Quick Links
        const quickLinks = document.createElement("div");
        quickLinks.style.display = "grid";
        quickLinks.style.gridTemplateColumns = "repeat(auto-fit, minmax(250px, 1fr))";
        quickLinks.style.gap = "20px";
        quickLinks.style.marginTop = "40px";
        
        const chapters = [
            { title: "Chapter 7", desc: "JavaScript Objects", color: Colors.PRIMARY, page: "Service" },
            { title: "Chapter 8", desc: "DOM Manipulation", color: Colors.SECONDARY, page: "Service" },
            { title: "Chapter 9", desc: "JavaScript Events", color: Colors.ACCENT, page: "Service" },
            { title: "About Me", desc: "Student Information", color: Colors.WARNING, page: "About" }
        ];
        
        chapters.forEach(chap => {
            const card = document.createElement("div");
            card.style.background = chap.color + "20";
            card.style.padding = "25px";
            card.style.borderRadius = "15px";
            card.style.textAlign = "center";
            card.style.cursor = "pointer";
            card.style.transition = "all 0.3s";
            card.style.border = `2px solid ${chap.color}40`;
            
            card.onmouseenter = () => {
                card.style.transform = "translateY(-10px)";
                card.style.boxShadow = `0 15px 30px ${chap.color}40`;
            };
            card.onmouseleave = () => {
                card.style.transform = "translateY(0)";
                card.style.boxShadow = "none";
            };
            
            card.onclick = () => showPage(chap.page);
            
            const titleEl = document.createElement("h3");
            titleEl.innerText = chap.title;
            titleEl.style.color = chap.color;
            titleEl.style.marginBottom = "10px";
            
            const descEl = document.createElement("p");
            descEl.innerText = chap.desc;
            descEl.style.color = Colors.LIGHT;
            
            card.append(titleEl, descEl);
            quickLinks.appendChild(card);
            Animator.slideUp(card);
        });
        
        main.appendChild(quickLinks);
    }
    
    //SERVICE PAGE
    if (page === "Service") {
        // CHAPTER 7: JAVASCRIPT OBJECTS
        const ch7 = document.createElement("div");
        ch7.style.background = "rgba(106, 17, 203, 0.1)";
        ch7.style.padding = "25px";
        ch7.style.margin = "30px 0";
        ch7.style.borderRadius = "15px";
        ch7.style.borderLeft = `5px solid ${Colors.PRIMARY}`;
        
        const ch7Title = document.createElement("h3");
        ch7Title.innerHTML = ` <span style="color:${Colors.PRIMARY}">Chapter 7: JavaScript Objects</span>`;
        ch7Title.style.marginTop = "0";
        
        const ch7Desc = document.createElement("p");
        ch7Desc.textContent = "Objects are collections of key-value pairs used to store structured data.";
        ch7Desc.style.marginBottom = "20px";
        
        const ch7Btn = document.createElement("button");
        ch7Btn.innerHTML = "Show ALL Examples";
        ch7Btn.style.background = Colors.PRIMARY;
        ch7Btn.style.color = "white";
        ch7Btn.style.border = "none";
        ch7Btn.style.padding = "12px 24px";
        ch7Btn.style.borderRadius = "8px";
        ch7Btn.style.cursor = "pointer";
        ch7Btn.style.fontSize = "1rem";
        ch7Btn.style.fontWeight = "bold";
        ch7Btn.style.display = "block";
        ch7Btn.style.margin = "0 auto 20px auto";
        
        const ch7Result = document.createElement("div");
        ch7Result.id = "ch7-result";
        ch7Result.style.marginTop = "20px";
        ch7Result.style.padding = "20px";
        ch7Result.style.background = "rgba(0,0,0,0.2)";
        ch7Result.style.borderRadius = "10px";
        ch7Result.style.display = "none";
        
        ch7Btn.onclick = () => {
            if (ch7Result.style.display === "none") {
                ch7Result.style.display = "block";
                ch7Btn.innerHTML = "📕 Hide Examples";
                Animator.fadeIn(ch7Result);
                
                // ALL EXAMPLES FROM CHAPTER 7
                ch7Result.innerHTML = `
                    <div style="margin-bottom: 25px;">
                        <h4 style="color: ${Colors.PRIMARY}; border-bottom: 2px solid ${Colors.PRIMARY}50; padding-bottom: 5px;">1. Object Literal Notation</h4>
                        <pre style="background: rgba(106, 17, 203, 0.1); padding: 15px; border-radius: 8px; overflow: auto; color: ${Colors.LIGHT};">
// Creating object with literal notation
const student = {
    name: "Ali",
    age: 20,
    major: "IT",
    displayInfo: function() {
        return \`\${this.name} studies \${this.major}\`;
    }
};

console.log(student.displayInfo());
// Output: "Ali studies IT"
                        </pre>
                        <div style="padding: 10px; background: rgba(106, 17, 203, 0.2); border-radius: 5px; margin-top: 10px;">
                            <strong>Result:</strong> ${(() => {
                                const student = { name: "Ali", age: 20, major: "IT", displayInfo: function() { return `${this.name} studies ${this.major}`; } };
                                return student.displayInfo();
                            })()}
                        </div>
                    </div>
                    
                    <div style="margin-bottom: 25px;">
                        <h4 style="color: ${Colors.PRIMARY}; border-bottom: 2px solid ${Colors.PRIMARY}50; padding-bottom: 5px;">2. Constructor Function</h4>
                        <pre style="background: rgba(106, 17, 203, 0.1); padding: 15px; border-radius: 8px; overflow: auto; color: ${Colors.LIGHT};">
// Constructor Function
function Person(name, age, city) {
    this.name = name;
    this.age = age;
    this.city = city;
    this.greet = function() {
        return "Hello, I'm " + this.name;
    };
}

// Creating objects
const person1 = new Person("Ahmed", 25, "Mogadishu");
const person2 = new Person("Fatima", 22, "Hargeisa");
                        </pre>
                        <div style="padding: 10px; background: rgba(106, 17, 203, 0.2); border-radius: 5px; margin-top: 10px;">
                            <strong>Results:</strong><br>
                            Person 1: ${(() => {
                                function Person(name, age, city) {
                                    this.name = name;
                                    this.age = age;
                                    this.city = city;
                                    this.greet = function() { return "Hello, I'm " + this.name; };
                                }
                                return new Person("Ahmed", 25, "Mogadishu").greet();
                            })()}<br>
                            Person 2: ${(() => {
                                function Person(name, age, city) {
                                    this.name = name;
                                    this.age = age;
                                    this.city = city;
                                    this.greet = function() { return "Hello, I'm " + this.name; };
                                }
                                return new Person("Fatima", 22, "Hargeisa").greet();
                            })()}
                        </div>
                    </div>
                    
                    <div style="margin-bottom: 25px;">
                        <h4 style="color: ${Colors.PRIMARY}; border-bottom: 2px solid ${Colors.PRIMARY}50; padding-bottom: 5px;">3. Accessing Properties</h4>
                        <pre style="background: rgba(106, 17, 203, 0.1); padding: 15px; border-radius: 8px; overflow: auto; color: ${Colors.LIGHT};">
const car = {
    brand: "Toyota",
    model: "Corolla",
    year: 2020
};

// Dot Notation
console.log(car.brand); // "Toyota"

// Bracket Notation
console.log(car["model"]); // "Corolla"

// Dynamic property access
const property = "year";
console.log(car[property]); // 2020
                        </pre>
                        <div style="padding: 10px; background: rgba(106, 17, 203, 0.2); border-radius: 5px; margin-top: 10px;">
                            <strong>Results:</strong><br>
                            Dot: ${(() => { const car = { brand: "Toyota", model: "Corolla", year: 2020 }; return car.brand; })()}<br>
                            Bracket: ${(() => { const car = { brand: "Toyota", model: "Corolla", year: 2020 }; return car["model"]; })()}<br>
                            Dynamic: ${(() => { const car = { brand: "Toyota", model: "Corolla", year: 2020 }; const property = "year"; return car[property]; })()}
                        </div>
                    </div>
                    
                    <div style="margin-bottom: 25px;">
                        <h4 style="color: ${Colors.PRIMARY}; border-bottom: 2px solid ${Colors.PRIMARY}50; padding-bottom: 5px;">4. Modifying & Adding Properties</h4>
                        <pre style="background: rgba(106, 17, 203, 0.1); padding: 15px; border-radius: 8px; overflow: auto; color: ${Colors.LIGHT};">
let student = {
    name: "Abdi",
    age: 21
};

// Modify existing property
student.age = 22;

// Add new properties
student.phone = "612345678";
student.nationality = "Somali";
student["university"] = "Jamhuriya";

// Add method
student.introduce = function() {
    return \`I'm \${this.name}, \${this.age} years old\`;
};
                        </pre>
                        <div style="padding: 10px; background: rgba(106, 17, 203, 0.2); border-radius: 5px; margin-top: 10px;">
                            <strong>Result:</strong> ${(() => {
                                let student = { name: "Abdi", age: 21 };
                                student.age = 22;
                                student.phone = "612345678";
                                student.nationality = "Somali";
                                student["university"] = "Jamhuriya";
                                student.introduce = function() { return `I'm ${this.name}, ${this.age} years old`; };
                                return student.introduce();
                            })()}
                        </div>
                    </div>
                    
                    <div style="margin-bottom: 25px;">
                        <h4 style="color: ${Colors.PRIMARY}; border-bottom: 2px solid ${Colors.PRIMARY}50; padding-bottom: 5px;">5. Methods in Objects</h4>
                        <pre style="background: rgba(106, 17, 203, 0.1); padding: 15px; border-radius: 8px; overflow: auto; color: ${Colors.LIGHT};">
const calculator = {
    value: 0,
    
    add: function(num) {
        this.value += num;
        return this;
    },
    
    subtract: function(num) {
        this.value -= num;
        return this;
    },
    
    multiply: function(num) {
        this.value *= num;
        return this;
    },
    
    getValue: function() {
        return this.value;
    }
};

// Method chaining
const result = calculator.add(10).multiply(2).subtract(5).getValue();
                        </pre>
                        <div style="padding: 10px; background: rgba(106, 17, 203, 0.2); border-radius: 5px; margin-top: 10px;">
                            <strong>Result:</strong> Calculator value after operations: ${(() => {
                                const calculator = {
                                    value: 0,
                                    add: function(num) { this.value += num; return this; },
                                    subtract: function(num) { this.value -= num; return this; },
                                    multiply: function(num) { this.value *= num; return this; },
                                    getValue: function() { return this.value; }
                                };
                                return calculator.add(10).multiply(2).subtract(5).getValue();
                            })()}
                        </div>
                    </div>
                    
                    <div style="margin-bottom: 25px;">
                        <h4 style="color: ${Colors.PRIMARY}; border-bottom: 2px solid ${Colors.PRIMARY}50; padding-bottom: 5px;">6. Iteration in Objects</h4>
                        <pre style="background: rgba(106, 17, 203, 0.1); padding: 15px; border-radius: 8px; overflow: auto; color: ${Colors.LIGHT};">
const book = {
    title: "JavaScript Guide",
    author: "John Doe",
    pages: 300,
    price: 29.99
};

// for...in loop
for (let key in book) {
    console.log(key + ": " + book[key]);
}

// Object.keys()
const keys = Object.keys(book);
console.log(keys); // ["title", "author", "pages", "price"]

// Object.values()
const values = Object.values(book);
console.log(values); // ["JavaScript Guide", "John Doe", 300, 29.99]

// Object.entries()
const entries = Object.entries(book);
console.log(entries); // [["title", "JavaScript Guide"], ...]
                        </pre>
                        <div style="padding: 10px; background: rgba(106, 17, 203, 0.2); border-radius: 5px; margin-top: 10px;">
                            <strong>Results:</strong><br>
                            Keys: ${(() => {
                                const book = { title: "JavaScript Guide", author: "John Doe", pages: 300, price: 29.99 };
                                return Object.keys(book).join(", ");
                            })()}<br>
                            Values: ${(() => {
                                const book = { title: "JavaScript Guide", author: "John Doe", pages: 300, price: 29.99 };
                                return Object.values(book).join(", ");
                            })()}<br>
                            Number of entries: ${(() => {
                                const book = { title: "JavaScript Guide", author: "John Doe", pages: 300, price: 29.99 };
                                return Object.entries(book).length;
                            })()}
                        </div>
                    </div>
                    
                    <div style="margin-bottom: 25px;">
                        <h4 style="color: ${Colors.PRIMARY}; border-bottom: 2px solid ${Colors.PRIMARY}50; padding-bottom: 5px;">7. JSON (JavaScript Object Notation)</h4>
                        <pre style="background: rgba(106, 17, 203, 0.1); padding: 15px; border-radius: 8px; overflow: auto; color: ${Colors.LIGHT};">
// JavaScript object
const user = {
    name: "Mohamed",
    age: 30,
    city: "Kismayo",
    active: true
};

// Convert to JSON string
const jsonString = JSON.stringify(user);

// Convert back to JavaScript object
const parsedObject = JSON.parse(jsonString);

// Pretty JSON
const prettyJSON = JSON.stringify(user, null, 2);
                        </pre>
                        <div style="padding: 10px; background: rgba(106, 17, 203, 0.2); border-radius: 5px; margin-top: 10px;">
                            <strong>Results:</strong><br>
                            JSON String: ${(() => {
                                const user = { name: "Mohamed", age: 30, city: "Kismayo", active: true };
                                return JSON.stringify(user);
                            })()}<br>
                            Parsed Name: ${(() => {
                                const user = { name: "Mohamed", age: 30, city: "Kismayo", active: true };
                                return JSON.parse(JSON.stringify(user)).name;
                            })()}
                        </div>
                    </div>
                    
                    <div>
                        <h4 style="color: ${Colors.PRIMARY}; border-bottom: 2px solid ${Colors.PRIMARY}50; padding-bottom: 5px;">8. ES6 Class Syntax</h4>
                        <pre style="background: rgba(106, 17, 203, 0.1); padding: 15px; border-radius: 8px; overflow: auto; color: ${Colors.LIGHT};">
// Class definition
class Car {
    constructor(brand, model, year) {
        this.brand = brand;
        this.model = model;
        this.year = year;
    }
    
    // Method
    getInfo() {
        return \`\${this.brand} \${this.model} (\${this.year})\`;
    }
    
    // Static method
    static createCar(brand, model, year) {
        return new Car(brand, model, year);
    }
}

// Create instances
const myCar = new Car("Toyota", "Camry", 2022);
const staticCar = Car.createCar("Honda", "Civic", 2023);
                        </pre>
                        <div style="padding: 10px; background: rgba(106, 17, 203, 0.2); border-radius: 5px; margin-top: 10px;">
                            <strong>Results:</strong><br>
                            myCar: ${(() => {
                                class Car {
                                    constructor(brand, model, year) {
                                        this.brand = brand;
                                        this.model = model;
                                        this.year = year;
                                    }
                                    getInfo() { return `${this.brand} ${this.model} (${this.year})`; }
                                    static createCar(brand, model, year) { return new Car(brand, model, year); }
                                }
                                return new Car("Toyota", "Camry", 2022).getInfo();
                            })()}<br>
                            staticCar: ${(() => {
                                class Car {
                                    constructor(brand, model, year) {
                                        this.brand = brand;
                                        this.model = model;
                                        this.year = year;
                                    }
                                    getInfo() { return `${this.brand} ${this.model} (${this.year})`; }
                                    static createCar(brand, model, year) { return new Car(brand, model, year); }
                                }
                                return Car.createCar("Honda", "Civic", 2023).getInfo();
                            })()}
                        </div>
                    </div>
                `;
            } else {
                ch7Result.style.display = "none";
                ch7Btn.innerHTML = "📖 Show ALL Examples";
            }
        };
        
        ch7.append(ch7Title, ch7Desc, ch7Btn, ch7Result);
        main.appendChild(ch7);
        
        // CHAPTER 8: DOM MANIPULATION
        const ch8 = document.createElement("div");
        ch8.style.background = "rgba(37, 117, 252, 0.1)";
        ch8.style.padding = "25px";
        ch8.style.margin = "30px 0";
        ch8.style.borderRadius = "15px";
        ch8.style.borderLeft = `5px solid ${Colors.SECONDARY}`;
        
        const ch8Title = document.createElement("h3");
        ch8Title.innerHTML = ` <span style="color:${Colors.SECONDARY}">Chapter 8: DOM Manipulation</span>`;
        ch8Title.style.marginTop = "0";
        
        const ch8Desc = document.createElement("p");
        ch8Desc.textContent = "Manipulate HTML elements dynamically using JavaScript. Includes 12 detailed examples.";
        ch8Desc.style.marginBottom = "20px";
        
        const ch8Btn = document.createElement("button");
        ch8Btn.innerHTML = " Show 12 DOM Examples";
        ch8Btn.style.background = Colors.SECONDARY;
        ch8Btn.style.color = "white";
        ch8Btn.style.border = "none";
        ch8Btn.style.padding = "12px 24px";
        ch8Btn.style.borderRadius = "8px";
        ch8Btn.style.cursor = "pointer";
        ch8Btn.style.fontSize = "1rem";
        ch8Btn.style.fontWeight = "bold";
        ch8Btn.style.display = "block";
        ch8Btn.style.margin = "0 auto 20px auto";
        
        const ch8Result = document.createElement("div");
        ch8Result.id = "ch8-result";
        ch8Result.style.marginTop = "20px";
        ch8Result.style.padding = "20px";
        ch8Result.style.background = "rgba(0,0,0,0.2)";
        ch8Result.style.borderRadius = "10px";
        ch8Result.style.display = "none";
        
        ch8Btn.onclick = () => {
            if (ch8Result.style.display === "none") {
                ch8Result.style.display = "block";
                ch8Btn.innerHTML = "📕 Hide Examples";
                Animator.fadeIn(ch8Result);
                
                // ALL 12 DOM EXAMPLES
                ch8Result.innerHTML = `
                    <div style="margin-bottom: 30px;">
                        <h4 style="color: ${Colors.SECONDARY}; border-bottom: 2px solid ${Colors.SECONDARY}50; padding-bottom: 5px;">1. Selecting Elements - getElementById</h4>
                        <div style="margin: 15px 0; padding: 20px; background: rgba(37, 117, 252, 0.1); border-radius: 8px;">
                            <p id="demo-id">Element with ID 'demo-id'</p>
                            <button onclick="demoGetById()" style="background: ${Colors.SECONDARY}; color: white; border: none; padding: 8px 16px; border-radius: 5px; cursor: pointer; margin-top: 10px;">Select by ID</button>
                            <div id="result-by-id" style="margin-top: 15px; padding: 10px; background: rgba(0,0,0,0.3); border-radius: 5px; min-height: 30px;"></div>
                        </div>
                        <pre style="background: rgba(37, 117, 252, 0.1); padding: 15px; border-radius: 8px; overflow: auto; color: ${Colors.LIGHT};">
// Select element by ID
const element = document.getElementById('demo-id');
element.style.color = 'red';
element.textContent = 'Selected by ID!';
                        </pre>
                    </div>
                    
                    <div style="margin-bottom: 30px;">
                        <h4 style="color: ${Colors.SECONDARY}; border-bottom: 2px solid ${Colors.SECONDARY}50; padding-bottom: 5px;">2. Selecting Elements - getElementsByClassName</h4>
                        <div style="margin: 15px 0; padding: 20px; background: rgba(37, 117, 252, 0.1); border-radius: 8px;">
                            <p class="demo-class">Element with class 'demo-class'</p>
                            <p>Regular paragraph</p>
                            <p class="demo-class">Another element with class</p>
                            <button onclick="demoGetByClass()" style="background: ${Colors.SECONDARY}; color: white; border: none; padding: 8px 16px; border-radius: 5px; cursor: pointer; margin-top: 10px;">Select by Class</button>
                            <div id="result-by-class" style="margin-top: 15px; padding: 10px; background: rgba(0,0,0,0.3); border-radius: 5px; min-height: 30px;"></div>
                        </div>
                        <pre style="background: rgba(37, 117, 252, 0.1); padding: 15px; border-radius: 8px; overflow: auto; color: ${Colors.LIGHT};">
// Select elements by class name
const elements = document.getElementsByClassName('demo-class');
for (let i = 0; i < elements.length; i++) {
    elements[i].style.color = 'blue';
    elements[i].style.fontWeight = 'bold';
}
                        </pre>
                    </div>
                    
                    <div style="margin-bottom: 30px;">
                        <h4 style="color: ${Colors.SECONDARY}; border-bottom: 2px solid ${Colors.SECONDARY}50; padding-bottom: 5px;">3. Selecting Elements - getElementsByTagName</h4>
                        <div style="margin: 15px 0; padding: 20px; background: rgba(37, 117, 252, 0.1); border-radius: 8px;">
                            <p>First paragraph</p>
                            <div>Div element</div>
                            <p>Second paragraph</p>
                            <span>Span element</span>
                            <p>Third paragraph</p>
                            <button onclick="demoGetByTag()" style="background: ${Colors.SECONDARY}; color: white; border: none; padding: 8px 16px; border-radius: 5px; cursor: pointer; margin-top: 10px;">Select by Tag Name</button>
                            <div id="result-by-tag" style="margin-top: 15px; padding: 10px; background: rgba(0,0,0,0.3); border-radius: 5px; min-height: 30px;"></div>
                        </div>
                        <pre style="background: rgba(37, 117, 252, 0.1); padding: 15px; border-radius: 8px; overflow: auto; color: ${Colors.LIGHT};">
// Select elements by tag name
const paragraphs = document.getElementsByTagName('p');
for (let p of paragraphs) {
    p.style.border = '1px solid orange';
    p.style.padding = '5px';
}
                        </pre>
                    </div>
                    
                    <div style="margin-bottom: 30px;">
                        <h4 style="color: ${Colors.SECONDARY}; border-bottom: 2px solid ${Colors.SECONDARY}50; padding-bottom: 5px;">4. Selecting Elements - querySelector</h4>
                        <div style="margin: 15px 0; padding: 20px; background: rgba(37, 117, 252, 0.1); border-radius: 8px;">
                            <div class="query-demo">First div with class</div>
                            <div>Regular div</div>
                            <div class="query-demo">Second div with class</div>
                            <button onclick="demoQuerySelector()" style="background: ${Colors.SECONDARY}; color: white; border: none; padding: 8px 16px; border-radius: 5px; cursor: pointer; margin-top: 10px;">Use querySelector</button>
                            <div id="result-query" style="margin-top: 15px; padding: 10px; background: rgba(0,0,0,0.3); border-radius: 5px; min-height: 30px;"></div>
                        </div>
                        <pre style="background: rgba(37, 117, 252, 0.1); padding: 15px; border-radius: 8px; overflow: auto; color: ${Colors.LIGHT};">
// Select first matching element
const firstDiv = document.querySelector('.query-demo');
firstDiv.style.background = 'lightgreen';
firstDiv.textContent = 'First matching element selected!';
                        </pre>
                    </div>
                    
                    <div style="margin-bottom: 30px;">
                        <h4 style="color: ${Colors.SECONDARY}; border-bottom: 2px solid ${Colors.SECONDARY}50; padding-bottom: 5px;">5. Selecting Elements - querySelectorAll</h4>
                        <div style="margin: 15px 0; padding: 20px; background: rgba(37, 117, 252, 0.1); border-radius: 8px;">
                            <span class="query-all">Span 1</span>
                            <span>Regular span</span>
                            <span class="query-all">Span 2</span>
                            <span class="query-all">Span 3</span>
                            <button onclick="demoQuerySelectorAll()" style="background: ${Colors.SECONDARY}; color: white; border: none; padding: 8px 16px; border-radius: 5px; cursor: pointer; margin-top: 10px;">Use querySelectorAll</button>
                            <div id="result-query-all" style="margin-top: 15px; padding: 10px; background: rgba(0,0,0,0.3); border-radius: 5px; min-height: 30px;"></div>
                        </div>
                        <pre style="background: rgba(37, 117, 252, 0.1); padding: 15px; border-radius: 8px; overflow: auto; color: ${Colors.LIGHT};">
// Select all matching elements
const allSpans = document.querySelectorAll('.query-all');
allSpans.forEach(span => {
    span.style.color = 'purple';
    span.style.fontWeight = 'bold';
});
                        </pre>
                    </div>
                    
                    <div style="margin-bottom: 30px;">
                        <h4 style="color: ${Colors.SECONDARY}; border-bottom: 2px solid ${Colors.SECONDARY}50; padding-bottom: 5px;">6. Changing Text Content</h4>
                        <div style="margin: 15px 0; padding: 20px; background: rgba(37, 117, 252, 0.1); border-radius: 8px;">
                            <p id="text-content">Original text content</p>
                            <button onclick="demoChangeText()" style="background: ${Colors.SECONDARY}; color: white; border: none; padding: 8px 16px; border-radius: 5px; cursor: pointer; margin-top: 10px;">Change Text</button>
                        </div>
                        <pre style="background: rgba(37, 117, 252, 0.1); padding: 15px; border-radius: 8px; overflow: auto; color: ${Colors.LIGHT};">
// Change text content
const textElement = document.getElementById('text-content');
textElement.textContent = 'Text changed using JavaScript!';
textElement.style.color = 'red';
textElement.style.fontSize = '18px';
                        </pre>
                    </div>
                    
                    <div style="margin-bottom: 30px;">
                        <h4 style="color: ${Colors.SECONDARY}; border-bottom: 2px solid ${Colors.SECONDARY}50; padding-bottom: 5px;">7. Changing Inner HTML</h4>
                        <div style="margin: 15px 0; padding: 20px; background: rgba(37, 117, 252, 0.1); border-radius: 8px;">
                            <div id="inner-html">Original content</div>
                            <button onclick="demoInnerHTML()" style="background: ${Colors.SECONDARY}; color: white; border: none; padding: 8px 16px; border-radius: 5px; cursor: pointer; margin-top: 10px;">Change Inner HTML</button>
                        </div>
                        <pre style="background: rgba(37, 117, 252, 0.1); padding: 15px; border-radius: 8px; overflow: auto; color: ${Colors.LIGHT};">
// Change inner HTML
const htmlElement = document.getElementById('inner-html');
htmlElement.innerHTML = '<strong>Bold text</strong> and <em>italic text</em><br>New line added!';
htmlElement.style.padding = '10px';
htmlElement.style.background = 'lightblue';
                        </pre>
                    </div>
                    
                    <div style="margin-bottom: 30px;">
                        <h4 style="color: ${Colors.SECONDARY}; border-bottom: 2px solid ${Colors.SECONDARY}50; padding-bottom: 5px;">8. Changing CSS Styles</h4>
                        <div style="margin: 15px 0; padding: 20px; background: rgba(37, 117, 252, 0.1); border-radius: 8px;">
                            <div id="style-demo">Style me!</div>
                            <button onclick="demoChangeStyle()" style="background: ${Colors.SECONDARY}; color: white; border: none; padding: 8px 16px; border-radius: 5px; cursor: pointer; margin-top: 10px; margin-right: 10px;">Change Style</button>
                            <button onclick="demoResetStyle()" style="background: ${Colors.DANGER}; color: white; border: none; padding: 8px 16px; border-radius: 5px; cursor: pointer;">Reset Style</button>
                        </div>
                        <pre style="background: rgba(37, 117, 252, 0.1); padding: 15px; border-radius: 8px; overflow: auto; color: ${Colors.LIGHT};">
// Change multiple CSS styles
const styleElement = document.getElementById('style-demo');
styleElement.style.cssText = \`
    background: linear-gradient(45deg, red, yellow);
    color: white;
    padding: 20px;
    border-radius: 10px;
    font-size: 24px;
    text-align: center;
    margin: 10px;
    box-shadow: 0 4px 8px rgba(0,0,0,0.3);
\`;
                        </pre>
                    </div>
                    
                    <div style="margin-bottom: 30px;">
                        <h4 style="color: ${Colors.SECONDARY}; border-bottom: 2px solid ${Colors.SECONDARY}50; padding-bottom: 5px;">9. Creating New Elements</h4>
                        <div style="margin: 15px 0; padding: 20px; background: rgba(37, 117, 252, 0.1); border-radius: 8px;">
                            <div id="element-container" style="min-height: 100px; padding: 10px; background: rgba(0,0,0,0.3); border-radius: 5px; margin-bottom: 15px;">
                                <p>New elements will appear here</p>
                            </div>
                            <input type="text" id="element-text" placeholder="Enter element text" style="width: 70%; padding: 8px; margin-right: 10px; background: rgba(255,255,255,0.1); border: 1px solid ${Colors.SECONDARY}; color: white; border-radius: 4px;">
                            <select id="element-type" style="padding: 8px; background: rgba(255,255,255,0.1); border: 1px solid ${Colors.SECONDARY}; color: white; border-radius: 4px; margin-right: 10px;">
                                <option value="p">Paragraph</option>
                                <option value="div">Div</option>
                                <option value="span">Span</option>
                                <option value="h3">Heading</option>
                            </select>
                            <button onclick="demoCreateElement()" style="background: ${Colors.SECONDARY}; color: white; border: none; padding: 8px 16px; border-radius: 5px; cursor: pointer;">Create Element</button>
                            <button onclick="demoClearElements()" style="background: ${Colors.DANGER}; color: white; border: none; padding: 8px 16px; border-radius: 5px; cursor: pointer; margin-left: 10px;">Clear All</button>
                        </div>
                        <pre style="background: rgba(37, 117, 252, 0.1); padding: 15px; border-radius: 8px; overflow: auto; color: ${Colors.LIGHT};">
// Create and append new element
const container = document.getElementById('element-container');
const newElement = document.createElement('div');
newElement.textContent = 'Newly created element';
newElement.style.background = 'lightgreen';
newElement.style.padding = '10px';
newElement.style.margin = '5px';
newElement.style.borderRadius = '5px';
container.appendChild(newElement);
                        </pre>
                    </div>
                    
                    <div style="margin-bottom: 30px;">
                        <h4 style="color: ${Colors.SECONDARY}; border-bottom: 2px solid ${Colors.SECONDARY}50; padding-bottom: 5px;">10. Removing Elements</h4>
                        <div style="margin: 15px 0; padding: 20px; background: rgba(37, 117, 252, 0.1); border-radius: 8px;">
                            <div id="remove-container">
                                <p id="to-remove-1">First element (will be removed)</p>
                                <p id="to-remove-2">Second element (will be removed)</p>
                                <p id="to-remove-3">Third element (will be removed)</p>
                                <p>This element stays</p>
                            </div>
                            <div style="margin-top: 15px;">
                                <button onclick="demoRemoveFirst()" style="background: ${Colors.SECONDARY}; color: white; border: none; padding: 8px 16px; border-radius: 5px; cursor: pointer; margin-right: 10px;">Remove First</button>
                                <button onclick="demoRemoveAll()" style="background: ${Colors.DANGER}; color: white; border: none; padding: 8px 16px; border-radius: 5px; cursor: pointer;">Remove All Marked</button>
                            </div>
                        </div>
                        <pre style="background: rgba(37, 117, 252, 0.1); padding: 15px; border-radius: 8px; overflow: auto; color: ${Colors.LIGHT};">
// Remove element from DOM
const elementToRemove = document.getElementById('to-remove-1');
elementToRemove.remove();

// Alternative: remove child
const container = document.getElementById('remove-container');
const firstChild = container.firstElementChild;
container.removeChild(firstChild);
                        </pre>
                    </div>
                    
                    <div style="margin-bottom: 30px;">
                        <h4 style="color: ${Colors.SECONDARY}; border-bottom: 2px solid ${Colors.SECONDARY}50; padding-bottom: 5px;">11. Modifying Attributes</h4>
                        <div style="margin: 15px 0; padding: 20px; background: rgba(37, 117, 252, 0.1); border-radius: 8px;">
                            <a href="#" id="link-demo" title="Original title">Click me</a>
                            <img src="" alt="Image demo" id="img-demo" style="width: 100px; height: 100px; background: gray; margin: 10px; display: block;">
                            <div style="margin-top: 15px;">
                                <button onclick="demoChangeAttr()" style="background: ${Colors.SECONDARY}; color: white; border: none; padding: 8px 16px; border-radius: 5px; cursor: pointer; margin-right: 10px;">Change Attributes</button>
                                <button onclick="demoGetAttr()" style="background: ${Colors.SECONDARY}; color: white; border: none; padding: 8px 16px; border-radius: 5px; cursor: pointer;">Get Attributes</button>
                            </div>
                            <div id="attr-result" style="margin-top: 15px; padding: 10px; background: rgba(0,0,0,0.3); border-radius: 5px; min-height: 30px;"></div>
                        </div>
                        <pre style="background: rgba(37, 117, 252, 0.1); padding: 15px; border-radius: 8px; overflow: auto; color: ${Colors.LIGHT};">
// Set and get attributes
const link = document.getElementById('link-demo');
link.setAttribute('href', 'https://example.com');
link.setAttribute('title', 'New title');
link.setAttribute('target', '_blank');

const hrefValue = link.getAttribute('href');
const titleValue = link.getAttribute('title');
                        </pre>
                    </div>
                    
                    <div>
                        <h4 style="color: ${Colors.SECONDARY}; border-bottom: 2px solid ${Colors.SECONDARY}50; padding-bottom: 5px;">12. DOM Traversal</h4>
                        <div style="margin: 15px 0; padding: 20px; background: rgba(37, 117, 252, 0.1); border-radius: 8px;">
                            <div id="traversal-demo">
                                <p>Parent element</p>
                                <div id="child-1">First child</div>
                                <div id="child-2">Middle child (selected)</div>
                                <div id="child-3">Last child</div>
                                <p>Sibling after</p>
                            </div>
                            <div style="margin-top: 15px;">
                                <button onclick="demoTraverseParent()" style="background: ${Colors.SECONDARY}; color: white; border: none; padding: 8px 16px; border-radius: 5px; cursor: pointer; margin-right: 10px;">Get Parent</button>
                                <button onclick="demoTraverseChildren()" style="background: ${Colors.SECONDARY}; color: white; border: none; padding: 8px 16px; border-radius: 5px; cursor: pointer; margin-right: 10px;">Get Children</button>
                                <button onclick="demoTraverseSiblings()" style="background: ${Colors.SECONDARY}; color: white; border: none; padding: 8px 16px; border-radius: 5px; cursor: pointer;">Get Siblings</button>
                            </div>
                            <div id="traversal-result" style="margin-top: 15px; padding: 10px; background: rgba(0,0,0,0.3); border-radius: 5px; min-height: 30px;"></div>
                        </div>
                        <pre style="background: rgba(37, 117, 252, 0.1); padding: 15px; border-radius: 8px; overflow: auto; color: ${Colors.LIGHT};">
// DOM Traversal methods
const selected = document.getElementById('child-2');

// Get parent
const parent = selected.parentNode;

// Get children
const children = parent.children;

// Get siblings
const nextSibling = selected.nextElementSibling;
const prevSibling = selected.previousElementSibling;

// Get first/last child
const firstChild = parent.firstElementChild;
const lastChild = parent.lastElementChild;
                        </pre>
                    </div>
                `;
                
                // Adding all DOM demo functions
                window.demoGetById = function() {
                    const element = document.getElementById('demo-id');
                    element.style.color = Colors.WARNING;
                    element.textContent = 'Selected by ID! Changed at: ' + new Date().toLocaleTimeString();
                    element.style.fontWeight = 'bold';
                    document.getElementById('result-by-id').textContent = 'Element selected and modified successfully!';
                };
                
                window.demoGetByClass = function() {
                    const elements = document.getElementsByClassName('demo-class');
                    for (let i = 0; i < elements.length; i++) {
                        elements[i].style.color = Colors.SECONDARY;
                        elements[i].style.fontWeight = 'bold';
                        elements[i].style.border = '1px solid ' + Colors.SECONDARY;
                        elements[i].style.padding = '5px';
                    }
                    document.getElementById('result-by-class').textContent = `Modified ${elements.length} elements with class 'demo-class'`;
                };
                
                window.demoGetByTag = function() {
                    const paragraphs = document.getElementsByTagName('p');
                    let count = 0;
                    for (let p of paragraphs) {
                        p.style.border = '2px solid ' + Colors.ACCENT;
                        p.style.padding = '8px';
                        p.style.margin = '5px';
                        count++;
                    }
                    document.getElementById('result-by-tag').textContent = `Modified ${count} <p> elements`;
                };
                
                window.demoQuerySelector = function() {
                    const firstDiv = document.querySelector('.query-demo');
                    if (firstDiv) {
                        firstDiv.style.background = Colors.WARNING;
                        firstDiv.style.color = Colors.DARK;
                        firstDiv.textContent = 'First matching element selected!';
                        firstDiv.style.padding = '10px';
                        firstDiv.style.borderRadius = '5px';
                        document.getElementById('result-query').textContent = 'First matching .query-demo element modified';
                    }
                };
                
                window.demoQuerySelectorAll = function() {
                    const allSpans = document.querySelectorAll('.query-all');
                    allSpans.forEach((span, index) => {
                        span.style.color = Colors.PRIMARY;
                        span.style.fontWeight = 'bold';
                        span.style.fontSize = '18px';
                        span.textContent = `Span ${index + 1} (modified)`;
                    });
                    document.getElementById('result-query-all').textContent = `Modified ${allSpans.length} elements with class 'query-all'`;
                };
                
                window.demoChangeText = function() {
                    const textElement = document.getElementById('text-content');
                    textElement.textContent = 'Text changed at: ' + new Date().toLocaleTimeString();
                    textElement.style.color = Colors.DANGER;
                    textElement.style.fontSize = '20px';
                    textElement.style.fontWeight = 'bold';
                };
                
                window.demoInnerHTML = function() {
                    const htmlElement = document.getElementById('inner-html');
                    htmlElement.innerHTML = `
                        <strong>Bold text updated</strong> and <em>italic text</em><br>
                        <span style="color: ${Colors.ACCENT};">Colored span</span><br>
                        Current time: ${new Date().toLocaleTimeString()}<br>
                        <button style="background: ${Colors.SECONDARY}; color: white; border: none; padding: 5px 10px; border-radius: 3px; margin-top: 5px;">New Button</button>
                    `;
                    htmlElement.style.padding = '15px';
                    htmlElement.style.background = 'rgba(0, 176, 155, 0.2)';
                    htmlElement.style.borderRadius = '8px';
                };
                
                window.demoChangeStyle = function() {
                    const styleElement = document.getElementById('style-demo');
                    const colors = [Colors.PRIMARY, Colors.SECONDARY, Colors.ACCENT, Colors.WARNING, Colors.DANGER];
                    const randomColor = colors[Math.floor(Math.random() * colors.length)];
                    
                    styleElement.style.cssText = `
                        background: ${randomColor};
                        color: white;
                        padding: 20px;
                        border-radius: 15px;
                        font-size: 24px;
                        text-align: center;
                        margin: 10px 0;
                        box-shadow: 0 6px 12px rgba(0,0,0,0.4);
                        transform: rotate(${Math.random() * 10 - 5}deg);
                        transition: all 0.3s;
                    `;
                    styleElement.textContent = 'Styled! ' + new Date().toLocaleTimeString();
                };
                
                window.demoResetStyle = function() {
                    const styleElement = document.getElementById('style-demo');
                    styleElement.style.cssText = '';
                    styleElement.textContent = 'Style me!';
                };
                
                window.demoCreateElement = function() {
                    const container = document.getElementById('element-container');
                    const text = document.getElementById('element-text').value || 'New element';
                    const type = document.getElementById('element-type').value;
                    
                    const newElement = document.createElement(type);
                    newElement.textContent = `${text} - ${new Date().toLocaleTimeString()}`;
                    newElement.style.background = 'rgba(37, 117, 252, 0.2)';
                    newElement.style.padding = '10px';
                    newElement.style.margin = '5px 0';
                    newElement.style.borderRadius = '5px';
                    newElement.style.borderLeft = `3px solid ${Colors.SECONDARY}`;
                    
                    if (type === 'h3') {
                        newElement.style.fontSize = '20px';
                        newElement.style.fontWeight = 'bold';
                    }
                    
                    container.appendChild(newElement);
                    document.getElementById('element-text').value = '';
                };
                
                window.demoClearElements = function() {
                    const container = document.getElementById('element-container');
                    while (container.children.length > 1) {
                        container.removeChild(container.lastChild);
                    }
                };
                
                window.demoRemoveFirst = function() {
                    const container = document.getElementById('remove-container');
                    const elements = container.querySelectorAll('[id^="to-remove-"]');
                    if (elements.length > 0) {
                        elements[0].remove();
                    }
                };
                
                window.demoRemoveAll = function() {
                    const container = document.getElementById('remove-container');
                    const elements = container.querySelectorAll('[id^="to-remove-"]');
                    elements.forEach(el => el.remove());
                };
                
                window.demoChangeAttr = function() {
                    const link = document.getElementById('link-demo');
                    link.setAttribute('href', 'https://www.example.com');
                    link.setAttribute('title', 'Visit Example Website');
                    link.setAttribute('target', '_blank');
                    link.textContent = 'Visit Example.com (new tab)';
                    
                    const img = document.getElementById('img-demo');
                    img.setAttribute('src', 'https://via.placeholder.com/100x100/6A11CB/FFFFFF?text=DOM');
                    img.setAttribute('alt', 'DOM Manipulation Example');
                    
                    document.getElementById('attr-result').innerHTML = `
                        Link href: ${link.getAttribute('href')}<br>
                        Link title: ${link.getAttribute('title')}<br>
                        Image src: ${img.getAttribute('src')}
                    `;
                };
                
                window.demoGetAttr = function() {
                    const link = document.getElementById('link-demo');
                    const img = document.getElementById('img-demo');
                    
                    document.getElementById('attr-result').innerHTML = `
                        <strong>Current Attributes:</strong><br>
                        Link href: <code>${link.getAttribute('href')}</code><br>
                        Link title: <code>${link.getAttribute('title')}</code><br>
                        Image src: <code>${img.getAttribute('src') || 'Not set'}</code><br>
                        Image alt: <code>${img.getAttribute('alt')}</code>
                    `;
                };
                
                window.demoTraverseParent = function() {
                    const selected = document.getElementById('child-2');
                    const parent = selected.parentNode;
                    
                    document.getElementById('traversal-result').innerHTML = `
                        <strong>Parent Element:</strong><br>
                        Tag: ${parent.tagName}<br>
                        ID: ${parent.id || 'No ID'}<br>
                        Children: ${parent.children.length}
                    `;
                    
                    parent.style.border = `2px solid ${Colors.PRIMARY}`;
                    parent.style.padding = '10px';
                };
                
                window.demoTraverseChildren = function() {
                    const parent = document.getElementById('traversal-demo');
                    const children = parent.children;
                    let childrenHTML = '';
                    
                    for (let i = 0; i < children.length; i++) {
                        children[i].style.background = 'rgba(106, 17, 203, 0.1)';
                        children[i].style.padding = '5px';
                        children[i].style.margin = '2px';
                        childrenHTML += `${i + 1}. ${children[i].tagName} - ${children[i].textContent}<br>`;
                    }
                    
                    document.getElementById('traversal-result').innerHTML = `
                        <strong>Children (${children.length}):</strong><br>
                        ${childrenHTML}
                    `;
                };
                
                window.demoTraverseSiblings = function() {
                    const selected = document.getElementById('child-2');
                    const prevSibling = selected.previousElementSibling;
                    const nextSibling = selected.nextElementSibling;
                    
                    if (prevSibling) prevSibling.style.background = Colors.ACCENT + '40';
                    if (nextSibling) nextSibling.style.background = Colors.WARNING + '40';
                    selected.style.background = Colors.SECONDARY + '40';
                    
                    document.getElementById('traversal-result').innerHTML = `
                        <strong>Siblings:</strong><br>
                        Previous: ${prevSibling ? prevSibling.textContent : 'None'}<br>
                        Current: ${selected.textContent}<br>
                        Next: ${nextSibling ? nextSibling.textContent : 'None'}
                    `;
                };
                
            } else {
                ch8Result.style.display = "none";
                ch8Btn.innerHTML = "📖 Show 12 DOM Examples";
            }
        };
        
        ch8.append(ch8Title, ch8Desc, ch8Btn, ch8Result);
        main.appendChild(ch8);
        
        // CHAPTER 9: JAVASCRIPT EVENTS
        const ch9 = document.createElement("div");
        ch9.style.background = "rgba(0, 176, 155, 0.1)";
        ch9.style.padding = "25px";
        ch9.style.margin = "30px 0";
        ch9.style.borderRadius = "15px";
        ch9.style.borderLeft = `5px solid ${Colors.ACCENT}`;
        
        const ch9Title = document.createElement("h3");
        ch9Title.innerHTML = ` <span style="color:${Colors.ACCENT}">Chapter 9: JavaScript Events</span>`;
        ch9Title.style.marginTop = "0";
        
        const ch9Desc = document.createElement("p");
        ch9Desc.textContent = "Handle user interactions with various event types. Includes 15 detailed examples.";
        ch9Desc.style.marginBottom = "20px";
        
        const ch9Btn = document.createElement("button");
        ch9Btn.innerHTML = "Show 15 Event Examples";
        ch9Btn.style.background = Colors.ACCENT;
        ch9Btn.style.color = "white";
        ch9Btn.style.border = "none";
        ch9Btn.style.padding = "12px 24px";
        ch9Btn.style.borderRadius = "8px";
        ch9Btn.style.cursor = "pointer";
        ch9Btn.style.fontSize = "1rem";
        ch9Btn.style.fontWeight = "bold";
        ch9Btn.style.display = "block";
        ch9Btn.style.margin = "0 auto 20px auto";
        
        const ch9Result = document.createElement("div");
        ch9Result.id = "ch9-result";
        ch9Result.style.marginTop = "20px";
        ch9Result.style.padding = "20px";
        ch9Result.style.background = "rgba(0,0,0,0.2)";
        ch9Result.style.borderRadius = "10px";
        ch9Result.style.display = "none";
        
        ch9Btn.onclick = () => {
            if (ch9Result.style.display === "none") {
                ch9Result.style.display = "block";
                ch9Btn.innerHTML = " Hide Examples";
                Animator.fadeIn(ch9Result);
                
                // ALL 15 EVENT EXAMPLES
                ch9Result.innerHTML = `
                    <div style="margin-bottom: 30px;">
                        <h4 style="color: ${Colors.ACCENT}; border-bottom: 2px solid ${Colors.ACCENT}50; padding-bottom: 5px;">1. Click Event</h4>
                        <div style="margin: 15px 0; padding: 20px; background: rgba(0, 176, 155, 0.1); border-radius: 8px; text-align: center;">
                            <button id="click-demo-btn" style="background: ${Colors.ACCENT}; color: white; border: none; padding: 15px 30px; border-radius: 8px; cursor: pointer; font-size: 1.1rem; font-weight: bold;">Click Me!</button>
                            <div id="click-result" style="margin-top: 15px; padding: 10px; background: rgba(0,0,0,0.3); border-radius: 5px; min-height: 30px;"></div>
                        </div>
                        <pre style="background: rgba(0, 176, 155, 0.1); padding: 15px; border-radius: 8px; overflow: auto; color: ${Colors.LIGHT};">
// Add click event listener
const button = document.getElementById('click-demo-btn');
let clickCount = 0;

button.addEventListener('click', function() {
    clickCount++;
    const result = document.getElementById('click-result');
    result.innerHTML = \`Button clicked \${clickCount} time\${clickCount !== 1 ? 's' : ''}!<br>
    Event type: \${event.type}<br>
    Timestamp: \${new Date().toLocaleTimeString()}\`;
    
    // Visual feedback
    this.style.transform = 'scale(0.95)';
    setTimeout(() => this.style.transform = 'scale(1)', 150);
});
                        </pre>
                    </div>
                    
                    <div style="margin-bottom: 30px;">
                        <h4 style="color: ${Colors.ACCENT}; border-bottom: 2px solid ${Colors.ACCENT}50; padding-bottom: 5px;">2. Double Click Event</h4>
                        <div style="margin: 15px 0; padding: 20px; background: rgba(0, 176, 155, 0.1); border-radius: 8px; text-align: center;">
                            <div id="dblclick-demo" style="padding: 30px; background: ${Colors.ACCENT}20; border-radius: 10px; cursor: pointer; transition: all 0.3s;">
                                <div style="font-size: 1.2rem;"> Double Click Me!</div>
                                <div style="font-size: 0.9rem; margin-top: 5px;">Try double-clicking quickly</div>
                            </div>
                            <div id="dblclick-result" style="margin-top: 15px; padding: 10px; background: rgba(0,0,0,0.3); border-radius: 5px; min-height: 30px;"></div>
                        </div>
                        <pre style="background: rgba(0, 176, 155, 0.1); padding: 15px; border-radius: 8px; overflow: auto; color: ${Colors.LIGHT};">
// Double click event
const dblElement = document.getElementById('dblclick-demo');
dblElement.addEventListener('dblclick', function() {
    const result = document.getElementById('dblclick-result');
    result.innerHTML = \`Double clicked!<br>
    Time: \${new Date().toLocaleTimeString()}\`;
    
    // Visual effect
    this.style.background = Colors.WARNING + '40';
    this.style.transform = 'scale(1.1)';
    setTimeout(() => {
        this.style.background = Colors.ACCENT + '20';
        this.style.transform = 'scale(1)';
    }, 300);
});
                        </pre>
                    </div>
                    
                    <div style="margin-bottom: 30px;">
                        <h4 style="color: ${Colors.ACCENT}; border-bottom: 2px solid ${Colors.ACCENT}50; padding-bottom: 5px;">3. Mouse Over & Out Events</h4>
                        <div style="margin: 15px 0; padding: 20px; background: rgba(0, 176, 155, 0.1); border-radius: 8px; text-align: center;">
                            <div id="hover-demo" style="padding: 40px; background: ${Colors.SECONDARY}20; border-radius: 15px; cursor: pointer; transition: all 0.3s;">
                                <div style="font-size: 1.3rem;">Hover Over Me!</div>
                                <div style="font-size: 0.9rem; margin-top: 10px;">Move mouse in and out</div>
                            </div>
                            <div id="hover-log" style="margin-top: 15px; padding: 10px; background: rgba(0,0,0,0.3); border-radius: 5px; min-height: 60px; max-height: 100px; overflow-y: auto; font-size: 0.9rem;"></div>
                        </div>
                        <pre style="background: rgba(0, 176, 155, 0.1); padding: 15px; border-radius: 8px; overflow: auto; color: ${Colors.LIGHT};">
// Mouse over and out events
const hoverElement = document.getElementById('hover-demo');
const hoverLog = document.getElementById('hover-log');

hoverElement.addEventListener('mouseover', function() {
    this.style.background = Colors.PRIMARY + '40';
    this.style.transform = 'translateY(-5px)';
    addToLog(' Mouse entered element', hoverLog);
});

hoverElement.addEventListener('mouseout', function() {
    this.style.background = Colors.SECONDARY + '20';
    this.style.transform = 'translateY(0)';
    addToLog(' Mouse left element', hoverLog);
});

function addToLog(message, logElement) {
    const entry = document.createElement('div');
    entry.textContent = \`[\${new Date().toLocaleTimeString()}] \${message}\`;
    entry.style.padding = '2px 0';
    entry.style.borderBottom = '1px solid rgba(255,255,255,0.1)';
    logElement.appendChild(entry);
    logElement.scrollTop = logElement.scrollHeight;
}
                        </pre>
                    </div>
                    
                    <div style="margin-bottom: 30px;">
                        <h4 style="color: ${Colors.ACCENT}; border-bottom: 2px solid ${Colors.ACCENT}50; padding-bottom: 5px;">4. Mouse Move Event</h4>
                        <div style="margin: 15px 0; padding: 20px; background: rgba(0, 176, 155, 0.1); border-radius: 8px; text-align: center;">
                            <div id="mousemove-demo" style="padding: 50px; background: ${Colors.WARNING}20; border-radius: 10px; cursor: crosshair; position: relative; overflow: hidden;">
                                <div style="font-size: 1.2rem;"> Move Mouse Here</div>
                                <div style="font-size: 0.9rem; margin-top: 10px;">Track mouse position</div>
                                <div id="mouse-position" style="position: absolute; top: 10px; right: 10px; background: rgba(0,0,0,0.5); padding: 5px 10px; border-radius: 5px; font-size: 0.8rem;">
                                    X: 0, Y: 0
                                </div>
                            </div>
                        </div>
                        <pre style="background: rgba(0, 176, 155, 0.1); padding: 15px; border-radius: 8px; overflow: auto; color: ${Colors.LIGHT};">
// Mouse move event
const moveElement = document.getElementById('mousemove-demo');
const posElement = document.getElementById('mouse-position');

moveElement.addEventListener('mousemove', function(event) {
    const x = event.offsetX;
    const y = event.offsetY;
    
    // Update position display
    posElement.textContent = \`X: \${x}, Y: \${y}\`;
    
    // Visual effect
    const red = Math.min(255, x);
    const green = Math.min(255, y);
    const blue = Math.min(255, (x + y) / 2);
    this.style.background = \`rgba(\${red}, \${green}, \${blue}, 0.2)\`;
});
                        </pre>
                    </div>
                    
                    <div style="margin-bottom: 30px;">
                        <h4 style="color: ${Colors.ACCENT}; border-bottom: 2px solid ${Colors.ACCENT}50; padding-bottom: 5px;">5. Mouse Down & Up Events</h4>
                        <div style="margin: 15px 0; padding: 20px; background: rgba(0, 176, 155, 0.1); border-radius: 8px; text-align: center;">
                            <div id="mousedown-demo" style="padding: 40px; background: ${Colors.DANGER}20; border-radius: 10px; cursor: pointer; transition: all 0.1s;">
                                <div style="font-size: 1.2rem;"> Press and Hold Mouse</div>
                                <div style="font-size: 0.9rem; margin-top: 10px;">Click down and release</div>
                            </div>
                            <div id="mousedown-log" style="margin-top: 15px; padding: 10px; background: rgba(0,0,0,0.3); border-radius: 5px; min-height: 30px;"></div>
                        </div>
                        <pre style="background: rgba(0, 176, 155, 0.1); padding: 15px; border-radius: 8px; overflow: auto; color: ${Colors.LIGHT};">
// Mouse down and up events
const mouseDownElement = document.getElementById('mousedown-demo');
const mouseDownLog = document.getElementById('mousedown-log');

mouseDownElement.addEventListener('mousedown', function() {
    this.style.background = Colors.DANGER + '40';
    this.style.transform = 'scale(0.95)';
    mouseDownLog.textContent = 'Mouse DOWN - Holding...';
});

mouseDownElement.addEventListener('mouseup', function() {
    this.style.background = Colors.DANGER + '20';
    this.style.transform = 'scale(1)';
    mouseDownLog.textContent = 'Mouse UP - Released!';
});

mouseDownElement.addEventListener('mouseleave', function() {
    this.style.background = Colors.DANGER + '20';
    this.style.transform = 'scale(1)';
});
                        </pre>
                    </div>
                    
                    <div style="margin-bottom: 30px;">
                        <h4 style="color: ${Colors.ACCENT}; border-bottom: 2px solid ${Colors.ACCENT}50; padding-bottom: 5px;">6. Key Down Event</h4>
                        <div style="margin: 15px 0; padding: 20px; background: rgba(0, 176, 155, 0.1); border-radius: 8px;">
                            <input type="text" id="keydown-input" placeholder="Press any key here..." style="width: 100%; padding: 12px; background: rgba(255,255,255,0.1); border: 2px solid ${Colors.ACCENT}; color: white; border-radius: 8px; font-size: 1rem;">
                            <div id="keydown-log" style="margin-top: 15px; padding: 10px; background: rgba(0,0,0,0.3); border-radius: 5px; min-height: 60px; max-height: 100px; overflow-y: auto; font-size: 0.9rem;">
                                Key events will appear here...
                            </div>
                        </div>
                        <pre style="background: rgba(0, 176, 155, 0.1); padding: 15px; border-radius: 8px; overflow: auto; color: ${Colors.LIGHT};">
// Key down event
const keyInput = document.getElementById('keydown-input');
const keyLog = document.getElementById('keydown-log');

keyInput.addEventListener('keydown', function(event) {
    const entry = document.createElement('div');
    entry.innerHTML = \` <strong>Key Down:</strong> "\${event.key}" (Code: \${event.code})<br>
    <small>Shift: \${event.shiftKey}, Ctrl: \${event.ctrlKey}, Alt: \${event.altKey}</small>\`;
    entry.style.padding = '5px 0';
    entry.style.borderBottom = '1px solid rgba(255,255,255,0.1)';
    keyLog.appendChild(entry);
    keyLog.scrollTop = keyLog.scrollHeight;
    
    // Limit log entries
    if (keyLog.children.length > 10) {
        keyLog.removeChild(keyLog.firstChild);
    }
});
                        </pre>
                    </div>
                    
                    <div style="margin-bottom: 30px;">
                        <h4 style="color: ${Colors.ACCENT}; border-bottom: 2px solid ${Colors.ACCENT}50; padding-bottom: 5px;">7. Key Up Event</h4>
                        <div style="margin: 15px 0; padding: 20px; background: rgba(0, 176, 155, 0.1); border-radius: 8px;">
                            <input type="text" id="keyup-input" placeholder="Type and release keys..." style="width: 100%; padding: 12px; background: rgba(255,255,255,0.1); border: 2px solid ${Colors.ACCENT}; color: white; border-radius: 8px; font-size: 1rem;">
                            <div id="keyup-log" style="margin-top: 15px; padding: 10px; background: rgba(0,0,0,0.3); border-radius: 5px; min-height: 60px; max-height: 100px; overflow-y: auto; font-size: 0.9rem;">
                                Key up events will appear here...
                            </div>
                        </div>
                        <pre style="background: rgba(0, 176, 155, 0.1); padding: 15px; border-radius: 8px; overflow: auto; color: ${Colors.LIGHT};">
// Key up event
const keyUpInput = document.getElementById('keyup-input');
const keyUpLog = document.getElementById('keyup-log');

keyUpInput.addEventListener('keyup', function(event) {
    const entry = document.createElement('div');
    entry.innerHTML = \` <strong>Key Up:</strong> "\${event.key}"<br>
    <small>Current value: "\${this.value}" (Length: \${this.value.length})</small>\`;
    entry.style.padding = '5px 0';
    entry.style.borderBottom = '1px solid rgba(255,255,255,0.1)';
    keyUpLog.appendChild(entry);
    keyUpLog.scrollTop = keyUpLog.scrollHeight;
    
    // Special key handling
    if (event.key === 'Enter') {
        entry.innerHTML += '<br><span style="color: ' + Colors.WARNING + ';"> Enter pressed!</span>';
    }
    if (event.key === 'Escape') {
        this.value = '';
        entry.innerHTML += '<br><span style="color: ' + Colors.DANGER + ';"> Cleared input!</span>';
    }
});
                        </pre>
                    </div>
                    
                    <div style="margin-bottom: 30px;">
                        <h4 style="color: ${Colors.ACCENT}; border-bottom: 2px solid ${Colors.ACCENT}50; padding-bottom: 5px;">8. Key Press Event</h4>
                        <div style="margin: 15px 0; padding: 20px; background: rgba(0, 176, 155, 0.1); border-radius: 8px;">
                            <input type="text" id="keypress-input" placeholder="Type characters here..." style="width: 100%; padding: 12px; background: rgba(255,255,255,0.1); border: 2px solid ${Colors.ACCENT}; color: white; border-radius: 8px; font-size: 1rem;">
                            <div id="keypress-log" style="margin-top: 15px; padding: 10px; background: rgba(0,0,0,0.3); border-radius: 5px; min-height: 60px; max-height: 100px; overflow-y: auto; font-size: 0.9rem;">
                                Character key presses will appear here...
                            </div>
                        </div>
                        <pre style="background: rgba(0, 176, 155, 0.1); padding: 15px; border-radius: 8px; overflow: auto; color: ${Colors.LIGHT};">
// Key press event (character keys only)
const keyPressInput = document.getElementById('keypress-input');
const keyPressLog = document.getElementById('keypress-log');

keyPressInput.addEventListener('keypress', function(event) {
    const entry = document.createElement('div');
    const charCode = event.charCode;
    const char = String.fromCharCode(charCode);
    
    entry.innerHTML = \` <strong>Key Press:</strong> "\${char}" (Char Code: \${charCode})<br>
    <small>Printable character detected</small>\`;
    entry.style.padding = '5px 0';
    entry.style.borderBottom = '1px solid rgba(255,255,255,0.1)';
    keyPressLog.appendChild(entry);
    keyPressLog.scrollTop = keyPressLog.scrollHeight;
    
    // Color code different character types
    if (char.match(/[a-z]/)) entry.style.color = Colors.ACCENT;
    else if (char.match(/[A-Z]/)) entry.style.color = Colors.PRIMARY;
    else if (char.match(/[0-9]/)) entry.style.color = Colors.WARNING;
    else entry.style.color = Colors.SECONDARY;
});
                        </pre>
                    </div>
                    
                    <div style="margin-bottom: 30px;">
                        <h4 style="color: ${Colors.ACCENT}; border-bottom: 2px solid ${Colors.ACCENT}50; padding-bottom: 5px;">9. Focus Event</h4>
                        <div style="margin: 15px 0; padding: 20px; background: rgba(0, 176, 155, 0.1); border-radius: 8px;">
                            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px;">
                                <div>
                                    <input type="text" id="focus-input-1" placeholder="Click to focus" style="width: 100%; padding: 10px; background: rgba(255,255,255,0.1); border: 2px solid ${Colors.ACCENT}50; color: white; border-radius: 5px;">
                                </div>
                                <div>
                                    <input type="email" id="focus-input-2" placeholder="Or click here" style="width: 100%; padding: 10px; background: rgba(255,255,255,0.1); border: 2px solid ${Colors.ACCENT}50; color: white; border-radius: 5px;">
                                </div>
                            </div>
                            <div id="focus-log" style="margin-top: 15px; padding: 10px; background: rgba(0,0,0,0.3); border-radius: 5px; min-height: 60px; max-height: 100px; overflow-y: auto; font-size: 0.9rem;">
                                Focus events will appear here...
                            </div>
                        </div>
                        <pre style="background: rgba(0, 176, 155, 0.1); padding: 15px; border-radius: 8px; overflow: auto; color: ${Colors.LIGHT};">
// Focus and blur events
const inputs = document.querySelectorAll('#focus-input-1, #focus-input-2');
const focusLog = document.getElementById('focus-log');

inputs.forEach(input => {
    input.addEventListener('focus', function() {
        this.style.borderColor = Colors.ACCENT;
        this.style.background = Colors.ACCENT + '10';
        
        const entry = document.createElement('div');
        entry.innerHTML = \` <strong>Focused:</strong> \${this.placeholder}\`;
        entry.style.padding = '2px 0';
        entry.style.color = Colors.ACCENT;
        focusLog.appendChild(entry);
        focusLog.scrollTop = focusLog.scrollHeight;
    });
    
    input.addEventListener('blur', function() {
        this.style.borderColor = Colors.ACCENT + '50';
        this.style.background = 'rgba(255,255,255,0.1)';
        
        const entry = document.createElement('div');
        entry.innerHTML = \`<strong>Blurred:</strong> \${this.placeholder}\`;
        entry.style.padding = '2px 0';
        entry.style.color = Colors.LIGHT;
        focusLog.appendChild(entry);
        focusLog.scrollTop = focusLog.scrollHeight;
    });
});
                        </pre>
                    </div>
                    
                    <div style="margin-bottom: 30px;">
                        <h4 style="color: ${Colors.ACCENT}; border-bottom: 2px solid ${Colors.ACCENT}50; padding-bottom: 5px;">10. Input Event</h4>
                        <div style="margin: 15px 0; padding: 20px; background: rgba(0, 176, 155, 0.1); border-radius: 8px;">
                            <textarea id="input-event-demo" rows="3" placeholder="Type something here..." style="width: 100%; padding: 12px; background: rgba(255,255,255,0.1); border: 2px solid ${Colors.ACCENT}; color: white; border-radius: 8px; font-size: 1rem; resize: vertical;"></textarea>
                            <div style="margin-top: 10px; display: flex; justify-content: space-between; font-size: 0.9rem;">
                                <div>Characters: <span id="char-count">0</span></div>
                                <div>Words: <span id="word-count">0</span></div>
                                <div>Lines: <span id="line-count">1</span></div>
                            </div>
                            <div id="input-log" style="margin-top: 15px; padding: 10px; background: rgba(0,0,0,0.3); border-radius: 5px; min-height: 60px; max-height: 100px; overflow-y: auto; font-size: 0.9rem;">
                                Input changes will appear here...
                            </div>
                        </div>
                        <pre style="background: rgba(0, 176, 155, 0.1); padding: 15px; border-radius: 8px; overflow: auto; color: ${Colors.LIGHT};">
// Input event (fires on every change)
const inputTextarea = document.getElementById('input-event-demo');
const inputLog = document.getElementById('input-log');

inputTextarea.addEventListener('input', function() {
    const text = this.value;
    const chars = text.length;
    const words = text.trim() === '' ? 0 : text.trim().split(/\s+/).length;
    const lines = text.split('\\n').length;
    
    // Update counters
    document.getElementById('char-count').textContent = chars;
    document.getElementById('word-count').textContent = words;
    document.getElementById('line-count').textContent = lines;
    
    // Log every 5th character
    if (chars > 0 && chars % 5 === 0) {
        const entry = document.createElement('div');
        entry.innerHTML = \` <strong>Typing:</strong> \${chars} characters, \${words} words\`;
        entry.style.padding = '2px 0';
        entry.style.borderBottom = '1px solid rgba(255,255,255,0.1)';
        inputLog.appendChild(entry);
        inputLog.scrollTop = inputLog.scrollHeight;
    }
    
    // Color code based on length
    if (chars > 100) this.style.borderColor = Colors.WARNING;
    else if (chars > 50) this.style.borderColor = Colors.ACCENT;
    else this.style.borderColor = Colors.SECONDARY;
});
                        </pre>
                    </div>
                    
                    <div style="margin-bottom: 30px;">
                        <h4 style="color: ${Colors.ACCENT}; border-bottom: 2px solid ${Colors.ACCENT}50; padding-bottom: 5px;">11. Change Event</h4>
                        <div style="margin: 15px 0; padding: 20px; background: rgba(0, 176, 155, 0.1); border-radius: 8px;">
                            <select id="change-select" style="width: 100%; padding: 10px; background: rgba(255,255,255,0.1); border: 2px solid ${Colors.ACCENT}; color: white; border-radius: 5px; margin-bottom: 15px;">
                                <option value="">Select a country</option>
                                <option value="Somalia">Somalia</option>
                                <option value="Kenya">Kenya</option>
                                <option value="Ethiopia">Ethiopia</option>
                                <option value="Djibouti">Djibouti</option>
                                <option value="Sudan">Sudan</option>
                            </select>
                            
                            <div style="margin-bottom: 15px;">
                                <label style="display: block; margin-bottom: 5px;">Checkboxes (try changing):</label>
                                <div style="display: flex; gap: 15px; flex-wrap: wrap;">
                                    <label><input type="checkbox" class="change-checkbox" value="HTML"> HTML</label>
                                    <label><input type="checkbox" class="change-checkbox" value="CSS"> CSS</label>
                                    <label><input type="checkbox" class="change-checkbox" value="JavaScript"> JavaScript</label>
                                    <label><input type="checkbox" class="change-checkbox" value="React"> React</label>
                                </div>
                            </div>
                            
                            <div id="change-log" style="margin-top: 15px; padding: 10px; background: rgba(0,0,0,0.3); border-radius: 5px; min-height: 60px; max-height: 100px; overflow-y: auto; font-size: 0.9rem;">
                                Change events will appear here...
                            </div>
                        </div>
                        <pre style="background: rgba(0, 176, 155, 0.1); padding: 15px; border-radius: 8px; overflow: auto; color: ${Colors.LIGHT};">
// Change event (fires when value changes and element loses focus)
const selectElement = document.getElementById('change-select');
const checkboxes = document.querySelectorAll('.change-checkbox');
const changeLog = document.getElementById('change-log');

selectElement.addEventListener('change', function() {
    const entry = document.createElement('div');
    entry.innerHTML = \`<strong>Select changed:</strong> \${this.value}\`;
    entry.style.padding = '2px 0';
    entry.style.color = Colors.PRIMARY;
    changeLog.appendChild(entry);
    changeLog.scrollTop = changeLog.scrollHeight;
});

checkboxes.forEach(checkbox => {
    checkbox.addEventListener('change', function() {
        const entry = document.createElement('div');
        const status = this.checked ? 'checked' : 'unchecked';
        entry.innerHTML = \` <strong>Checkbox changed:</strong> \${this.value} (\${status})\`;
        entry.style.padding = '2px 0';
        entry.style.color = Colors.WARNING;
        changeLog.appendChild(entry);
        changeLog.scrollTop = changeLog.scrollHeight;
    });
});
                        </pre>
                    </div>
                    
                    <div style="margin-bottom: 30px;">
                        <h4 style="color: ${Colors.ACCENT}; border-bottom: 2px solid ${Colors.ACCENT}50; padding-bottom: 5px;">12. Submit Event</h4>
                        <div style="margin: 15px 0; padding: 20px; background: rgba(0, 176, 255, 0.1); border-radius: 8px;">
                            <form id="submit-form" style="background: rgba(0,0,0,0.2); padding: 20px; border-radius: 10px;">
                                <h5 style="margin-top: 0; color: ${Colors.ACCENT};">Contact Form</h5>
                                <div style="margin-bottom: 15px;">
                                    <input type="text" placeholder="Your Name" required style="width: 100%; padding: 10px; background: rgba(255,255,255,0.1); border: 2px solid ${Colors.ACCENT}50; color: white; border-radius: 5px;">
                                </div>
                                <div style="margin-bottom: 15px;">
                                    <input type="email" placeholder="Your Email" required style="width: 100%; padding: 10px; background: rgba(255,255,255,0.1); border: 2px solid ${Colors.ACCENT}50; color: white; border-radius: 5px;">
                                </div>
                                <div style="margin-bottom: 20px;">
                                    <textarea placeholder="Your Message" rows="3" required style="width: 100%; padding: 10px; background: rgba(255,255,255,0.1); border: 2px solid ${Colors.ACCENT}50; color: white; border-radius: 5px;"></textarea>
                                </div>
                                <button type="submit" style="background: ${Colors.ACCENT}; color: white; border: none; padding: 12px 24px; border-radius: 5px; cursor: pointer; font-weight: bold;">Submit Form</button>
                            </form>
                            <div id="submit-log" style="margin-top: 15px; padding: 10px; background: rgba(0,0,0,0.3); border-radius: 5px; min-height: 30px;"></div>
                        </div>
                        <pre style="background: rgba(0, 176, 155, 0.1); padding: 15px; border-radius: 8px; overflow: auto; color: ${Colors.LIGHT};">
// Form submit event
const form = document.getElementById('submit-form');
const submitLog = document.getElementById('submit-log');

form.addEventListener('submit', function(event) {
    // Prevent page reload
    event.preventDefault();
    
    // Get form data
    const formData = new FormData(this);
    const name = this.querySelector('input[type="text"]').value;
    const email = this.querySelector('input[type="email"]').value;
    
    // Show success message
    submitLog.innerHTML = \`
        <div style="background: \${Colors.ACCENT}30; padding: 15px; border-radius: 5px;">
            <strong>Form Submitted Successfully!</strong><br>
            Name: \${name}<br>
            Email: \${email}<br>
            Time: \${new Date().toLocaleTimeString()}
        </div>
    \`;
    
    // Reset form after 2 seconds
    setTimeout(() => {
        this.reset();
        submitLog.innerHTML += '<div style="margin-top: 10px; color: ' + Colors.WARNING + ';"> Form reset</div>';
    }, 2000);
});
                        </pre>
                    </div>
                    
                    <div style="margin-bottom: 30px;">
                        <h4 style="color: ${Colors.ACCENT}; border-bottom: 2px solid ${Colors.ACCENT}50; padding-bottom: 5px;">13. Context Menu Event</h4>
                        <div style="margin: 15px 0; padding: 20px; background: rgba(0, 176, 155, 0.1); border-radius: 8px; text-align: center;">
                            <div id="context-demo" style="padding: 40px; background: ${Colors.PRIMARY}20; border-radius: 10px; cursor: context-menu;">
                                <div style="font-size: 1.2rem;"> Right Click Here</div>
                                <div style="font-size: 0.9rem; margin-top: 10px;">Try right-clicking (context menu)</div>
                            </div>
                            <div id="context-log" style="margin-top: 15px; padding: 10px; background: rgba(0,0,0,0.3); border-radius: 5px; min-height: 30px;"></div>
                        </div>
                        <pre style="background: rgba(0, 176, 155, 0.1); padding: 15px; border-radius: 8px; overflow: auto; color: ${Colors.LIGHT};">
// Context menu (right click) event
const contextElement = document.getElementById('context-demo');
const contextLog = document.getElementById('context-log');

contextElement.addEventListener('contextmenu', function(event) {
    // Prevent default context menu
    event.preventDefault();
    
    // Show custom message
    contextLog.innerHTML = \`
        <div style="background: \${Colors.PRIMARY}30; padding: 10px; border-radius: 5px;">
             <strong>Context menu prevented!</strong><br>
            Custom action triggered instead.<br>
            Coordinates: X=\${event.clientX}, Y=\${event.clientY}
        </div>
    \`;
    
    // Visual feedback
    this.style.background = Colors.PRIMARY + '40';
    setTimeout(() => this.style.background = Colors.PRIMARY + '20', 500);
});
                        </pre>
                    </div>
                    
                    <div style="margin-bottom: 30px;">
                        <h4 style="color: ${Colors.ACCENT}; border-bottom: 2px solid ${Colors.ACCENT}50; padding-bottom: 5px;">14. Scroll Event</h4>
                        <div style="margin: 15px 0; padding: 20px; background: rgba(0, 176, 155, 0.1); border-radius: 8px;">
                            <div id="scroll-demo" style="height: 150px; overflow-y: auto; padding: 10px; background: rgba(0,0,0,0.3); border-radius: 5px;">
                                ${Array.from({length: 20}, (_, i) => `<div style="padding: 10px; border-bottom: 1px solid rgba(255,255,255,0.1);">Item ${i + 1}</div>`).join('')}
                            </div>
                            <div style="margin-top: 10px; display: flex; justify-content: space-between; font-size: 0.9rem;">
                                <div>Scroll Position: <span id="scroll-position">0</span>px</div>
                                <div>Percentage: <span id="scroll-percent">0</span>%</div>
                                <div>Direction: <span id="scroll-direction">-</span></div>
                            </div>
                        </div>
                        <pre style="background: rgba(0, 176, 155, 0.1); padding: 15px; border-radius: 8px; overflow: auto; color: ${Colors.LIGHT};">
// Scroll event
const scrollElement = document.getElementById('scroll-demo');
let lastScrollTop = 0;

scrollElement.addEventListener('scroll', function() {
    const scrollTop = this.scrollTop;
    const scrollHeight = this.scrollHeight - this.clientHeight;
    const percent = scrollHeight > 0 ? Math.round((scrollTop / scrollHeight) * 100) : 0;
    
    // Update display
    document.getElementById('scroll-position').textContent = scrollTop;
    document.getElementById('scroll-percent').textContent = percent;
    
    // Determine direction
    const direction = scrollTop > lastScrollTop ? 'DOWN' : 'UP';
    document.getElementById('scroll-direction').textContent = direction;
    lastScrollTop = scrollTop;
    
    // Color code based on position
    const positionEl = document.getElementById('scroll-position');
    if (percent > 80) positionEl.style.color = Colors.DANGER;
    else if (percent > 50) positionEl.style.color = Colors.WARNING;
    else positionEl.style.color = Colors.ACCENT;
});
                        </pre>
                    </div>
                    
                    <div>
                        <h4 style="color: ${Colors.ACCENT}; border-bottom: 2px solid ${Colors.ACCENT}50; padding-bottom: 5px;">15. Event Delegation</h4>
                        <div style="margin: 15px 0; padding: 20px; background: rgba(0, 176, 155, 0.1); border-radius: 8px;">
                            <div style="margin-bottom: 15px;">
                                <button onclick="addDelegationItem()" style="background: ${Colors.ACCENT}; color: white; border: none; padding: 8px 16px; border-radius: 5px; cursor: pointer; margin-right: 10px;">Add New Item</button>
                                <button onclick="removeDelegationItem()" style="background: ${Colors.DANGER}; color: white; border: none; padding: 8px 16px; border-radius: 5px; cursor: pointer;">Remove Last Item</button>
                            </div>
                            
                            <div id="delegation-list" style="min-height: 100px; padding: 15px; background: rgba(0,0,0,0.3); border-radius: 5px;">
                                <div class="delegation-item" style="padding: 10px; margin: 5px 0; background: rgba(106, 17, 203, 0.2); border-radius: 5px; cursor: pointer;">
                                    Item 1 (Click me!)
                                </div>
                                <div class="delegation-item" style="padding: 10px; margin: 5px 0; background: rgba(106, 17, 203, 0.2); border-radius: 5px; cursor: pointer;">
                                    Item 2 (Click me!)
                                </div>
                                <div class="delegation-item" style="padding: 10px; margin: 5px 0; background: rgba(106, 17, 203, 0.2); border-radius: 5px; cursor: pointer;">
                                    Item 3 (Click me!)
                                </div>
                            </div>
                            
                            <div id="delegation-log" style="margin-top: 15px; padding: 10px; background: rgba(0,0,0,0.3); border-radius: 5px; min-height: 60px; max-height: 100px; overflow-y: auto; font-size: 0.9rem;">
                                Click events will appear here (even for dynamically added items)...
                            </div>
                        </div>
                        <pre style="background: rgba(0, 176, 155, 0.1); padding: 15px; border-radius: 8px; overflow: auto; color: ${Colors.LIGHT};">
// Event delegation - single listener on parent
const delegationList = document.getElementById('delegation-list');
const delegationLog = document.getElementById('delegation-log');
let itemCount = 3;

// Single event listener for all items (current and future)
delegationList.addEventListener('click', function(event) {
    if (event.target.classList.contains('delegation-item')) {
        const entry = document.createElement('div');
        entry.innerHTML = \` <strong>Clicked:</strong> \${event.target.textContent}<br>
        <small>Using event delegation - works for all items!</small>\`;
        entry.style.padding = '5px 0';
        entry.style.borderBottom = '1px solid rgba(255,255,255,0.1)';
        delegationLog.appendChild(entry);
        delegationLog.scrollTop = delegationLog.scrollHeight;
        
        // Visual feedback
        event.target.style.background = Colors.WARNING + '40';
        setTimeout(() => {
            event.target.style.background = 'rgba(106, 17, 203, 0.2)';
        }, 300);
    }
});

// Functions to add/remove items
function addDelegationItem() {
    itemCount++;
    const newItem = document.createElement('div');
    newItem.className = 'delegation-item';
    newItem.textContent = \`Item \${itemCount} (Dynamically added!)\`;
    newItem.style.padding = '10px';
    newItem.style.margin = '5px 0';
    newItem.style.background = 'rgba(37, 117, 252, 0.2)';
    newItem.style.borderRadius = '5px';
    newItem.style.cursor = 'pointer';
    delegationList.appendChild(newItem);
}

function removeDelegationItem() {
    const items = delegationList.querySelectorAll('.delegation-item');
    if (items.length > 0) {
        items[items.length - 1].remove();
        itemCount--;
    }
}
                        </pre>
                    </div>
                `;
                
                // Initialize all event examples
                setTimeout(() => {
                    // 1. Click Event
                    const clickBtn = document.getElementById('click-demo-btn');
                    let clickCount = 0;
                    
                    clickBtn.addEventListener('click', function(event) {
                        clickCount++;
                        const result = document.getElementById('click-result');
                        result.innerHTML = `Button clicked ${clickCount} time${clickCount !== 1 ? 's' : ''}!<br>
                        Event type: ${event.type}<br>
                        Timestamp: ${new Date().toLocaleTimeString()}`;
                        
                        this.style.transform = 'scale(0.95)';
                        setTimeout(() => this.style.transform = 'scale(1)', 150);
                    });
                    
                    // 2. Double Click Event
                    const dblElement = document.getElementById('dblclick-demo');
                    dblElement.addEventListener('dblclick', function() {
                        const result = document.getElementById('dblclick-result');
                        result.innerHTML = ` Double clicked!<br>
                        Time: ${new Date().toLocaleTimeString()}`;
                        
                        this.style.background = Colors.WARNING + '40';
                        this.style.transform = 'scale(1.1)';
                        setTimeout(() => {
                            this.style.background = Colors.ACCENT + '20';
                            this.style.transform = 'scale(1)';
                        }, 300);
                    });
                    
                    // 3. Mouse Over & Out Events
                    const hoverElement = document.getElementById('hover-demo');
                    const hoverLog = document.getElementById('hover-log');
                    
                    hoverElement.addEventListener('mouseover', function() {
                        this.style.background = Colors.PRIMARY + '40';
                        this.style.transform = 'translateY(-5px)';
                        addToLog(' Mouse entered element', hoverLog);
                    });
                    
                    hoverElement.addEventListener('mouseout', function() {
                        this.style.background = Colors.SECONDARY + '20';
                        this.style.transform = 'translateY(0)';
                        addToLog(' Mouse left element', hoverLog);
                    });
                    
                    // 4. Mouse Move Event
                    const moveElement = document.getElementById('mousemove-demo');
                    const posElement = document.getElementById('mouse-position');
                    
                    moveElement.addEventListener('mousemove', function(event) {
                        const x = event.offsetX;
                        const y = event.offsetY;
                        
                        posElement.textContent = `X: ${x}, Y: ${y}`;
                        
                        const red = Math.min(255, x);
                        const green = Math.min(255, y);
                        const blue = Math.min(255, (x + y) / 2);
                        this.style.background = `rgba(${red}, ${green}, ${blue}, 0.2)`;
                    });
                    
                    // 5. Mouse Down & Up Events
                    const mouseDownElement = document.getElementById('mousedown-demo');
                    const mouseDownLog = document.getElementById('mousedown-log');
                    
                    mouseDownElement.addEventListener('mousedown', function() {
                        this.style.background = Colors.DANGER + '40';
                        this.style.transform = 'scale(0.95)';
                        mouseDownLog.textContent = 'Mouse DOWN - Holding...';
                    });
                    
                    mouseDownElement.addEventListener('mouseup', function() {
                        this.style.background = Colors.DANGER + '20';
                        this.style.transform = 'scale(1)';
                        mouseDownLog.textContent = 'Mouse UP - Released!';
                    });
                    
                    mouseDownElement.addEventListener('mouseleave', function() {
                        this.style.background = Colors.DANGER + '20';
                        this.style.transform = 'scale(1)';
                    });
                    
                    // 6. Key Down Event
                    const keyInput = document.getElementById('keydown-input');
                    const keyLog = document.getElementById('keydown-log');
                    
                    keyInput.addEventListener('keydown', function(event) {
                        const entry = document.createElement('div');
                        entry.innerHTML = ` <strong>Key Down:</strong> "${event.key}" (Code: ${event.code})<br>
                        <small>Shift: ${event.shiftKey}, Ctrl: ${event.ctrlKey}, Alt: ${event.altKey}</small>`;
                        entry.style.padding = '5px 0';
                        entry.style.borderBottom = '1px solid rgba(255,255,255,0.1)';
                        keyLog.appendChild(entry);
                        keyLog.scrollTop = keyLog.scrollHeight;
                        
                        if (keyLog.children.length > 10) {
                            keyLog.removeChild(keyLog.firstChild);
                        }
                    });
                    
                    // 7. Key Up Event
                    const keyUpInput = document.getElementById('keyup-input');
                    const keyUpLog = document.getElementById('keyup-log');
                    
                    keyUpInput.addEventListener('keyup', function(event) {
                        const entry = document.createElement('div');
                        entry.innerHTML = ` <strong>Key Up:</strong> "${event.key}"<br>
                        <small>Current value: "${this.value}" (Length: ${this.value.length})</small>`;
                        entry.style.padding = '5px 0';
                        entry.style.borderBottom = '1px solid rgba(255,255,255,0.1)';
                        keyUpLog.appendChild(entry);
                        keyUpLog.scrollTop = keyUpLog.scrollHeight;
                        
                        if (event.key === 'Enter') {
                            entry.innerHTML += `<br><span style="color: ${Colors.WARNING};">Enter pressed!</span>`;
                        }
                        if (event.key === 'Escape') {
                            this.value = '';
                            entry.innerHTML += `<br><span style="color: ${Colors.DANGER};"> Cleared input!</span>`;
                        }
                    });
                    
                    // 8. Key Press Event
                    const keyPressInput = document.getElementById('keypress-input');
                    const keyPressLog = document.getElementById('keypress-log');
                    
                    keyPressInput.addEventListener('keypress', function(event) {
                        const entry = document.createElement('div');
                        const charCode = event.charCode;
                        const char = String.fromCharCode(charCode);
                        
                        entry.innerHTML = ` <strong>Key Press:</strong> "${char}" (Char Code: ${charCode})<br>
                        <small>Printable character detected</small>`;
                        entry.style.padding = '5px 0';
                        entry.style.borderBottom = '1px solid rgba(255,255,255,0.1)';
                        keyPressLog.appendChild(entry);
                        keyPressLog.scrollTop = keyPressLog.scrollHeight;
                        
                        if (char.match(/[a-z]/)) entry.style.color = Colors.ACCENT;
                        else if (char.match(/[A-Z]/)) entry.style.color = Colors.PRIMARY;
                        else if (char.match(/[0-9]/)) entry.style.color = Colors.WARNING;
                        else entry.style.color = Colors.SECONDARY;
                    });
                    
                    // 9. Focus Event
                    const inputs = document.querySelectorAll('#focus-input-1, #focus-input-2');
                    const focusLog = document.getElementById('focus-log');
                    
                    inputs.forEach(input => {
                        input.addEventListener('focus', function() {
                            this.style.borderColor = Colors.ACCENT;
                            this.style.background = Colors.ACCENT + '10';
                            
                            const entry = document.createElement('div');
                            entry.innerHTML = ` <strong>Focused:</strong> ${this.placeholder}`;
                            entry.style.padding = '2px 0';
                            entry.style.color = Colors.ACCENT;
                            focusLog.appendChild(entry);
                            focusLog.scrollTop = focusLog.scrollHeight;
                        });
                        
                        input.addEventListener('blur', function() {
                            this.style.borderColor = Colors.ACCENT + '50';
                            this.style.background = 'rgba(255,255,255,0.1)';
                            
                            const entry = document.createElement('div');
                            entry.innerHTML = ` <strong>Blurred:</strong> ${this.placeholder}`;
                            entry.style.padding = '2px 0';
                            entry.style.color = Colors.LIGHT;
                            focusLog.appendChild(entry);
                            focusLog.scrollTop = focusLog.scrollHeight;
                        });
                    });
                    
                    // 10. Input Event
                    const inputTextarea = document.getElementById('input-event-demo');
                    const inputLog = document.getElementById('input-log');
                    
                    inputTextarea.addEventListener('input', function() {
                        const text = this.value;
                        const chars = text.length;
                        const words = text.trim() === '' ? 0 : text.trim().split(/\s+/).length;
                        const lines = text.split('\n').length;
                        
                        document.getElementById('char-count').textContent = chars;
                        document.getElementById('word-count').textContent = words;
                        document.getElementById('line-count').textContent = lines;
                        
                        if (chars > 0 && chars % 5 === 0) {
                            const entry = document.createElement('div');
                            entry.innerHTML = ` <strong>Typing:</strong> ${chars} characters, ${words} words`;
                            entry.style.padding = '2px 0';
                            entry.style.borderBottom = '1px solid rgba(255,255,255,0.1)';
                            inputLog.appendChild(entry);
                            inputLog.scrollTop = inputLog.scrollHeight;
                        }
                        
                        if (chars > 100) this.style.borderColor = Colors.WARNING;
                        else if (chars > 50) this.style.borderColor = Colors.ACCENT;
                        else this.style.borderColor = Colors.SECONDARY;
                    });
                    
                    // 11. Change Event
                    const selectElement = document.getElementById('change-select');
                    const checkboxes = document.querySelectorAll('.change-checkbox');
                    const changeLog = document.getElementById('change-log');
                    
                    selectElement.addEventListener('change', function() {
                        const entry = document.createElement('div');
                        entry.innerHTML = ` <strong>Select changed:</strong> ${this.value}`;
                        entry.style.padding = '2px 0';
                        entry.style.color = Colors.PRIMARY;
                        changeLog.appendChild(entry);
                        changeLog.scrollTop = changeLog.scrollHeight;
                    });
                    
                    checkboxes.forEach(checkbox => {
                        checkbox.addEventListener('change', function() {
                            const entry = document.createElement('div');
                            const status = this.checked ? 'checked' : 'unchecked';
                            entry.innerHTML = ` <strong>Checkbox changed:</strong> ${this.value} (${status})`;
                            entry.style.padding = '2px 0';
                            entry.style.color = Colors.WARNING;
                            changeLog.appendChild(entry);
                            changeLog.scrollTop = changeLog.scrollHeight;
                        });
                    });
                    
                    // 12. Submit Event
                    const form = document.getElementById('submit-form');
                    const submitLog = document.getElementById('submit-log');
                    
                    form.addEventListener('submit', function(event) {
                        event.preventDefault();
                        
                        const name = this.querySelector('input[type="text"]').value;
                        const email = this.querySelector('input[type="email"]').value;
                        
                        submitLog.innerHTML = `
                            <div style="background: ${Colors.ACCENT}30; padding: 15px; border-radius: 5px;">
                                 <strong>Form Submitted Successfully!</strong><br>
                                Name: ${name}<br>
                                Email: ${email}<br>
                                Time: ${new Date().toLocaleTimeString()}
                            </div>
                        `;
                        
                        setTimeout(() => {
                            this.reset();
                            submitLog.innerHTML += `<div style="margin-top: 10px; color: ${Colors.WARNING};"> Form reset</div>`;
                        }, 2000);
                    });
                    
                    // 13. Context Menu Event
                    const contextElement = document.getElementById('context-demo');
                    const contextLog = document.getElementById('context-log');
                    
                    contextElement.addEventListener('contextmenu', function(event) {
                        event.preventDefault();
                        
                        contextLog.innerHTML = `
                            <div style="background: ${Colors.PRIMARY}30; padding: 10px; border-radius: 5px;">
                                 <strong>Context menu prevented!</strong><br>
                                Custom action triggered instead.<br>
                                Coordinates: X=${event.clientX}, Y=${event.clientY}
                            </div>
                        `;
                        
                        this.style.background = Colors.PRIMARY + '40';
                        setTimeout(() => this.style.background = Colors.PRIMARY + '20', 500);
                    });
                    
                    // 14. Scroll Event
                    const scrollElement = document.getElementById('scroll-demo');
                    let lastScrollTop = 0;
                    
                    scrollElement.addEventListener('scroll', function() {
                        const scrollTop = this.scrollTop;
                        const scrollHeight = this.scrollHeight - this.clientHeight;
                        const percent = scrollHeight > 0 ? Math.round((scrollTop / scrollHeight) * 100) : 0;
                        
                        document.getElementById('scroll-position').textContent = scrollTop;
                        document.getElementById('scroll-percent').textContent = percent;
                        
                        const direction = scrollTop > lastScrollTop ? 'DOWN' : 'UP';
                        document.getElementById('scroll-direction').textContent = direction;
                        lastScrollTop = scrollTop;
                        
                        const positionEl = document.getElementById('scroll-position');
                        if (percent > 80) positionEl.style.color = Colors.DANGER;
                        else if (percent > 50) positionEl.style.color = Colors.WARNING;
                        else positionEl.style.color = Colors.ACCENT;
                    });
                    
                    // 15. Event Delegation
                    const delegationList = document.getElementById('delegation-list');
                    const delegationLog = document.getElementById('delegation-log');
                    let itemCount = 3;
                    
                    delegationList.addEventListener('click', function(event) {
                        if (event.target.classList.contains('delegation-item')) {
                            const entry = document.createElement('div');
                            entry.innerHTML = ` <strong>Clicked:</strong> ${event.target.textContent}<br>
                            <small>Using event delegation - works for all items!</small>`;
                            entry.style.padding = '5px 0';
                            entry.style.borderBottom = '1px solid rgba(255,255,255,0.1)';
                            delegationLog.appendChild(entry);
                            delegationLog.scrollTop = delegationLog.scrollHeight;
                            
                            event.target.style.background = Colors.WARNING + '40';
                            setTimeout(() => {
                                event.target.style.background = 'rgba(106, 17, 203, 0.2)';
                            }, 300);
                        }
                    });
                    
                    // Helper function for logs
                    function addToLog(message, logElement) {
                        const entry = document.createElement('div');
                        entry.textContent = `[${new Date().toLocaleTimeString()}] ${message}`;
                        entry.style.padding = '2px 0';
                        entry.style.borderBottom = '1px solid rgba(255,255,255,0.1)';
                        logElement.appendChild(entry);
                        logElement.scrollTop = logElement.scrollHeight;
                        
                        if (logElement.children.length > 10) {
                            logElement.removeChild(logElement.firstChild);
                        }
                    }
                    
                    // Functions for delegation demo
                    window.addDelegationItem = function() {
                        itemCount++;
                        const newItem = document.createElement('div');
                        newItem.className = 'delegation-item';
                        newItem.textContent = `Item ${itemCount} (Dynamically added!)`;
                        newItem.style.padding = '10px';
                        newItem.style.margin = '5px 0';
                        newItem.style.background = 'rgba(37, 117, 252, 0.2)';
                        newItem.style.borderRadius = '5px';
                        newItem.style.cursor = 'pointer';
                        delegationList.appendChild(newItem);
                        
                        const entry = document.createElement('div');
                        entry.innerHTML = `➕ <strong>Added:</strong> Item ${itemCount}`;
                        entry.style.padding = '2px 0';
                        entry.style.color = Colors.ACCENT;
                        delegationLog.appendChild(entry);
                        delegationLog.scrollTop = delegationLog.scrollHeight;
                    };
                    
                    window.removeDelegationItem = function() {
                        const items = delegationList.querySelectorAll('.delegation-item');
                        if (items.length > 0) {
                            items[items.length - 1].remove();
                            itemCount--;
                            
                            const entry = document.createElement('div');
                            entry.innerHTML = ` <strong>Removed:</strong> Last item`;
                            entry.style.padding = '2px 0';
                            entry.style.color = Colors.DANGER;
                            delegationLog.appendChild(entry);
                            delegationLog.scrollTop = delegationLog.scrollHeight;
                        }
                    };
                    
                }, 100);
                
            } else {
                ch9Result.style.display = "none";
                ch9Btn.innerHTML = " Show 15 Event Examples";
            }
        };
        
        ch9.append(ch9Title, ch9Desc, ch9Btn, ch9Result);
        main.appendChild(ch9);
        
        // ASSIGNMENTS SECTION
        const assignmentsHeader = document.createElement('h2');
        assignmentsHeader.innerHTML = ' <span style="color:' + Colors.WARNING + '">Assignments</span>';
        assignmentsHeader.style.textAlign = "center";
        assignmentsHeader.style.margin = "50px 0 30px";
        assignmentsHeader.style.paddingBottom = "15px";
        assignmentsHeader.style.borderBottom = `2px solid ${Colors.WARNING}50`;
        main.appendChild(assignmentsHeader);
        
        // ASSIGNMENT 1: OBJECT BASICS
        const asg1 = document.createElement("div");
        asg1.style.background = "rgba(106, 17, 203, 0.1)";
        asg1.style.padding = "25px";
        asg1.style.margin = "30px 0";
        asg1.style.borderRadius = "15px";
        asg1.style.border = `2px dashed ${Colors.PRIMARY}80`;
        
        const asg1Title = document.createElement("h3");
        asg1Title.innerHTML = ` <span style="color:${Colors.PRIMARY}">Assignment 1: JavaScript Objects Basics</span>`;
        asg1Title.style.marginTop = "0";
        
        const asg1Desc = document.createElement("p");
        asg1Desc.textContent = "Create and manipulate objects, add properties, and convert to JSON.";
        asg1Desc.style.marginBottom = "20px";
        
        const asg1Btn = document.createElement("button");
        asg1Btn.innerHTML = " Show Assignment";
        asg1Btn.style.background = Colors.PRIMARY;
        asg1Btn.style.color = "white";
        asg1Btn.style.border = "none";
        asg1Btn.style.padding = "12px 24px";
        asg1Btn.style.borderRadius = "8px";
        asg1Btn.style.cursor = "pointer";
        asg1Btn.style.fontSize = "1rem";
        asg1Btn.style.fontWeight = "bold";
        
        const asg1Result = document.createElement("div");
        asg1Result.id = "asg1-result";
        asg1Result.style.marginTop = "20px";
        asg1Result.style.padding = "20px";
        asg1Result.style.background = "rgba(0,0,0,0.2)";
        asg1Result.style.borderRadius = "10px";
        asg1Result.style.display = "none";
        
        asg1Btn.onclick = () => {
            if (asg1Result.style.display === "none") {
                asg1Result.style.display = "block";
                asg1Btn.innerHTML = " Hide Assignment";
                Animator.fadeIn(asg1Result);
                
                // ASSIGNMENT 1 CONTENT
                const student = {
                    name: "Abdishakur",
                    age: 20,
                    city: "Mogadishu"
                };

                student.age = 22;
                student.city = "Kismayo";
                student.phone = "614746448";
                student.nationality = "Somali";

                const car = {
                    brand: "Toyota",
                    model: "Corolla",
                    year: 2019,
                    start: function () {
                        return "Car is starting";
                    }
                };

                const person = {
                    name: "Muna",
                    age: 19,
                    country: "Somalia"
                };

                asg1Result.innerHTML = `
                    <div style="margin-bottom: 25px;">
                        <h4 style="color: ${Colors.PRIMARY}; margin-top: 0;">Student Object:</h4>
                        <div style="padding: 15px; background: rgba(106, 17, 203, 0.2); border-radius: 8px;">
                            <strong>Student Object Properties:</strong><br>
                            Name: ${student.name}<br>
                            Age: ${student.age}<br>
                            City: ${student.city}<br>
                            Phone: ${student.phone}<br>
                            Nationality: ${student.nationality}
                        </div>
                    </div>
                    
                    <div style="margin-bottom: 25px;">
                        <h4 style="color: ${Colors.PRIMARY};">Car Object with Method:</h4>
                        <div style="padding: 15px; background: rgba(106, 17, 203, 0.2); border-radius: 8px;">
                            <strong>Car Object:</strong><br>
                            ${car.brand} ${car.model} (${car.year})<br>
                            Method Result: ${car.start()}
                        </div>
                    </div>
                    
                    <div style="margin-bottom: 25px;">
                        <h4 style="color: ${Colors.PRIMARY};">Iterating through Person Object:</h4>
                        <div style="padding: 15px; background: rgba(106, 17, 203, 0.2); border-radius: 8px;">
                            <strong>Person Properties:</strong>
                            <ul style="margin: 10px 0 0 20px; padding: 0;">
                                ${Object.keys(person).map(key => `<li>${key}: ${person[key]}</li>`).join('')}
                            </ul>
                        </div>
                    </div>
                    
                    <div>
                        <h4 style="color: ${Colors.PRIMARY};">Object to JSON:</h4>
                        <div style="padding: 15px; background: rgba(106, 17, 203, 0.2); border-radius: 8px;">
                            <strong>JSON String:</strong><br>
                            <pre style="background: rgba(0,0,0,0.3); padding: 10px; border-radius: 5px; overflow: auto; margin: 10px 0; color: ${Colors.WARNING};">${JSON.stringify({ name: "Ali", age: 27, skill: "JavaScript" }, null, 2)}</pre>
                        </div>
                    </div>
                    
                    <div style="margin-top: 25px; padding: 15px; background: rgba(0, 176, 155, 0.2); border-radius: 8px;">
                        <h4 style="color: ${Colors.ACCENT}; margin-top: 0;">Assignment Complete! </h4>
                        <p>All requirements have been implemented:</p>
                        <ul>
                            <li>✓ Created and modified student object</li>
                            <li>✓ Added new properties (phone, nationality)</li>
                            <li>✓ Created car object with method</li>
                            <li>✓ Iterated through object properties</li>
                            <li>✓ Converted object to JSON</li>
                        </ul>
                    </div>
                `;
            } else {
                asg1Result.style.display = "none";
                asg1Btn.innerHTML = " Show Assignment";
            }
        };
        
        asg1.append(asg1Title, asg1Desc, asg1Btn, asg1Result);
        main.appendChild(asg1);
        
        // ASSIGNMENT 2: OBJECT CREATION METHODS
        const asg2 = document.createElement("div");
        asg2.style.background = "rgba(37, 117, 252, 0.1)";
        asg2.style.padding = "25px";
        asg2.style.margin = "30px 0";
        asg2.style.borderRadius = "15px";
        asg2.style.border = `2px dashed ${Colors.SECONDARY}80`;
        
        const asg2Title = document.createElement("h3");
        asg2Title.innerHTML = ` <span style="color:${Colors.SECONDARY}">Assignment 2: Object Creation Methods</span>`;
        asg2Title.style.marginTop = "0";
        
        const asg2Desc = document.createElement("p");
        asg2Desc.textContent = "Different ways to create objects: literal, constructor, and new Object().";
        asg2Desc.style.marginBottom = "20px";
        
        const asg2Btn = document.createElement("button");
        asg2Btn.innerHTML = " Show Assignment";
        asg2Btn.style.background = Colors.SECONDARY;
        asg2Btn.style.color = "white";
        asg2Btn.style.border = "none";
        asg2Btn.style.padding = "12px 24px";
        asg2Btn.style.borderRadius = "8px";
        asg2Btn.style.cursor = "pointer";
        asg2Btn.style.fontSize = "1rem";
        asg2Btn.style.fontWeight = "bold";
        
        const asg2Result = document.createElement("div");
        asg2Result.id = "asg2-result";
        asg2Result.style.marginTop = "20px";
        asg2Result.style.padding = "20px";
        asg2Result.style.background = "rgba(0,0,0,0.2)";
        asg2Result.style.borderRadius = "10px";
        asg2Result.style.display = "none";
        
        asg2Btn.onclick = () => {
            if (asg2Result.style.display === "none") {
                asg2Result.style.display = "block";
                asg2Btn.innerHTML = " Hide Assignment";
                Animator.fadeIn(asg2Result);
                
                // ASSIGNMENT 2 CONTENT
                let student1 = new Object();
                student1.name = "Ali";
                student1.age = 20;
                student1.major = "IT";

                let student2 = {
                    name: "Amina",
                    age: 22,
                    major: "Computer Science"
                };

                function Student(name, age, major) {
                    this.name = name;
                    this.age = age;
                    this.major = major;
                }

                let student3 = new Student("Mohamed", 21, "Software Engineering");

                let students = [];
                for (let i = 1; i <= 10; i++) {
                    students.push(new Student("Student" + i, 18 + i, "Major" + i));
                }

                asg2Result.innerHTML = `
                    <div style="margin-bottom: 25px;">
                        <h4 style="color: ${Colors.SECONDARY}; margin-top: 0;">Three Creation Methods:</h4>
                        
                        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 15px; margin-top: 15px;">
                            <div style="padding: 15px; background: rgba(37, 117, 252, 0.2); border-radius: 8px;">
                                <strong>1. new Object()</strong><br>
                                Name: ${student1.name}<br>
                                Age: ${student1.age}<br>
                                Major: ${student1.major}
                            </div>
                            
                            <div style="padding: 15px; background: rgba(37, 117, 252, 0.2); border-radius: 8px;">
                                <strong>2. Object Literal</strong><br>
                                Name: ${student2.name}<br>
                                Age: ${student2.age}<br>
                                Major: ${student2.major}
                            </div>
                            
                            <div style="padding: 15px; background: rgba(37, 117, 252, 0.2); border-radius: 8px;">
                                <strong>3. Constructor</strong><br>
                                Name: ${student3.name}<br>
                                Age: ${student3.age}<br>
                                Major: ${student3.major}
                            </div>
                        </div>
                    </div>
                    
                    <div style="margin-bottom: 25px;">
                        <h4 style="color: ${Colors.SECONDARY};">Array of 10 Students:</h4>
                        <div style="max-height: 200px; overflow-y: auto; padding: 15px; background: rgba(37, 117, 252, 0.2); border-radius: 8px;">
                            <table style="width: 100%; border-collapse: collapse;">
                                <thead>
                                    <tr style="background: rgba(37, 117, 252, 0.3);">
                                        <th style="padding: 8px; text-align: left; border-bottom: 2px solid ${Colors.SECONDARY};">Name</th>
                                        <th style="padding: 8px; text-align: left; border-bottom: 2px solid ${Colors.SECONDARY};">Age</th>
                                        <th style="padding: 8px; text-align: left; border-bottom: 2px solid ${Colors.SECONDARY};">Major</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    ${students.map((s, i) => `
                                        <tr style="background: ${i % 2 === 0 ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.1)'};">
                                            <td style="padding: 8px; border-bottom: 1px solid rgba(255,255,255,0.1);">${s.name}</td>
                                            <td style="padding: 8px; border-bottom: 1px solid rgba(255,255,255,0.1);">${s.age}</td>
                                            <td style="padding: 8px; border-bottom: 1px solid rgba(255,255,255,0.1);">${s.major}</td>
                                        </tr>
                                    `).join('')}
                                </tbody>
                            </table>
                        </div>
                    </div>
                    
                    <div style="padding: 15px; background: rgba(0, 176, 155, 0.2); border-radius: 8px;">
                        <h4 style="color: ${Colors.ACCENT}; margin-top: 0;">Assignment Complete! </h4>
                        <p>All requirements have been implemented:</p>
                        <ul>
                            <li>✓ Created object using <code>new Object()</code></li>
                            <li>✓ Created object using literal notation</li>
                            <li>✓ Created object using constructor function</li>
                            <li>✓ Created array of 10 student objects</li>
                            <li>✓ Displayed all objects in organized format</li>
                        </ul>
                    </div>
                `;
            } else {
                asg2Result.style.display = "none";
                asg2Btn.innerHTML = " Show Assignment";
            }
        };
        
        asg2.append(asg2Title, asg2Desc, asg2Btn, asg2Result);
        main.appendChild(asg2);
    }
    
    //ABOUT PAGE
    if (page === "About") {
        const aboutContainer = document.createElement("div");
        aboutContainer.style.maxWidth = "800px";
        aboutContainer.style.margin = "0 auto";
        
        // Profile Card
        const profileCard = document.createElement("div");
        profileCard.style.background = Colors.GRADIENT_DARK;
        profileCard.style.padding = "40px";
        profileCard.style.borderRadius = "20px";
        profileCard.style.boxShadow = "0 15px 35px rgba(0,0,0,0.4)";
        profileCard.style.textAlign = "center";
        profileCard.style.marginBottom = "30px";
        
        const avatar = document.createElement("div");
        avatar.innerHTML = "👨‍🎓";
        avatar.style.fontSize = "80px";
        avatar.style.marginBottom = "20px";
        
        const name = document.createElement("h2");
        name.innerHTML = "Abdishakur <span style='color:" + Colors.WARNING + "'>Ibrahim</span>";
        name.style.marginBottom = "25px";
        
        const infoList = document.createElement("div");
        infoList.style.textAlign = "left";
        infoList.style.marginTop = "20px";
        infoList.style.display = "inline-block";
        
        const infoItems = [
            { icon: "🎓", label: "Student ID", value: "C6240350" },
            { icon: "📧", label: "Email", value: "abdishakur@gmail.com" },
            { icon: "📱", label: "Phone", value: "+252 61 474 6448" },
            { icon: "🏛️", label: "Class", value: "CNS242" },
            { icon: "🏫", label: "University", value: "Jamhuriya University" },
            { icon: "💻", label: "Skills", value: "HTML, CSS, JavaScript" },
            { icon: "🎯", label: "Project", value: "JavaScript Final Assignment" }
        ];
        
        infoItems.forEach(item => {
            const div = document.createElement("div");
            div.style.display = "flex";
            div.style.alignItems = "center";
            div.style.marginBottom = "15px";
            div.style.padding = "10px 15px";
            div.style.background = "rgba(255,255,255,0.05)";
            div.style.borderRadius = "8px";
            div.style.minWidth = "300px";
            
            div.innerHTML = `
                <span style="font-size: 1.5rem; margin-right: 15px;">${item.icon}</span>
                <div>
                    <strong style="color: ${Colors.PRIMARY};">${item.label}:</strong><br>
                    <span style="color: #CCCCCC;">${item.value}</span>
                </div>
            `;
            
            infoList.appendChild(div);
        });
        
        profileCard.append(avatar, name, infoList);
        aboutContainer.appendChild(profileCard);
        
        // Project References
        const refBox = document.createElement("div");
        refBox.style.padding = "30px";
        refBox.style.background = "rgba(42, 42, 42, 0.9)";
        refBox.style.borderRadius = "15px";
        refBox.style.borderLeft = `5px solid ${Colors.ACCENT}`;
        
        const refTitle = document.createElement("h3");
        refTitle.innerHTML = " <span style='color:" + Colors.ACCENT + "'>Project References</span>";
        refTitle.style.marginTop = "0";
        refTitle.style.marginBottom = "20px";
        
        const refList = document.createElement("div");
        
        const references = [
            {
                title: "CDC – Body Mass Index (BMI)",
                url: "https://www.cdc.gov/healthyweight/assessing/bmi/index.html"
            },
            {
                title: "FreeCodeCamp JavaScript Projects",
                url: "https://www.freecodecamp.org/news/javascript-projects-for-beginners/"
            }
        ];
        
        references.forEach(ref => {
            const refItem = document.createElement("div");
            refItem.style.marginBottom = "15px";
            refItem.style.padding = "15px";
            refItem.style.background = "rgba(0, 0, 0, 0.3)";
            refItem.style.borderRadius = "8px";
            
            refItem.innerHTML = `
                <div style="display: flex; align-items: flex-start; gap: 10px;">
                    <span style="font-size: 1.5rem;"></span>
                    <div>
                        <a href="${ref.url}" 
                           target="_blank" 
                           style="color: ${Colors.SECONDARY}; text-decoration: none; font-weight: bold; font-size: 1.1rem;">
                           ${ref.title}
                        </a>
                    </div>
                </div>
            `;
            
            refList.appendChild(refItem);
        });
        
        refBox.append(refTitle, refList);
        aboutContainer.appendChild(refBox);
        
        main.appendChild(aboutContainer);
    }
    
    // CONTACT PAGE
    if (page === "Contact") {
        const contactForm = document.createElement("div");
        contactForm.style.maxWidth = "500px";
        contactForm.style.margin = "0 auto";
        contactForm.style.padding = "30px";
        contactForm.style.background = Colors.GRADIENT_DARK;
        contactForm.style.borderRadius = "20px";
        contactForm.style.boxShadow = "0 10px 30px rgba(0,0,0,0.3)";
        
        const formTitle = document.createElement("h2");
        formTitle.innerHTML = "📞 <span style='color:" + Colors.WARNING + "'>Contact Me</span>";
        formTitle.style.marginTop = "0";
        formTitle.style.textAlign = "center";
        formTitle.style.marginBottom = "30px";
        
        // Create form
        const form = document.createElement("form");
        form.id = "contact-form";
        
        // Name field
        const nameGroup = document.createElement("div");
        nameGroup.style.marginBottom = "20px";
        nameGroup.innerHTML = `
            <label style="display: block; margin-bottom: 8px; color: ${Colors.LIGHT}; font-weight: bold;">Full Name *</label>
            <input type="text" id="contact-name" required 
                   style="width: 100%; padding: 12px; background: rgba(255,255,255,0.1); border: 2px solid ${Colors.PRIMARY}50; color: white; border-radius: 8px; font-size: 1rem;">
            <div id="name-error" style="color: ${Colors.DANGER}; font-size: 0.9rem; margin-top: 5px; min-height: 20px;"></div>
        `;
        
        // Email field
        const emailGroup = document.createElement("div");
        emailGroup.style.marginBottom = "20px";
        emailGroup.innerHTML = `
            <label style="display: block; margin-bottom: 8px; color: ${Colors.LIGHT}; font-weight: bold;">Email Address *</label>
            <input type="email" id="contact-email" required 
                   style="width: 100%; padding: 12px; background: rgba(255,255,255,0.1); border: 2px solid ${Colors.PRIMARY}50; color: white; border-radius: 8px; font-size: 1rem;">
            <div id="email-error" style="color: ${Colors.DANGER}; font-size: 0.9rem; margin-top: 5px; min-height: 20px;"></div>
        `;
        
        // Message field
        const messageGroup = document.createElement("div");
        messageGroup.style.marginBottom = "20px";
        messageGroup.innerHTML = `
            <label style="display: block; margin-bottom: 8px; color: ${Colors.LIGHT}; font-weight: bold;">Your Message *</label>
            <textarea id="contact-message" rows="5" required 
                      style="width: 100%; padding: 12px; background: rgba(255,255,255,0.1); border: 2px solid ${Colors.PRIMARY}50; color: white; border-radius: 8px; font-size: 1rem; resize: vertical;"></textarea>
            <div id="message-error" style="color: ${Colors.DANGER}; font-size: 0.9rem; margin-top: 5px; min-height: 20px;"></div>
        `;
        
        // Submit button
        const submitBtn = document.createElement("button");
        submitBtn.type = "submit";
        submitBtn.innerHTML = " Send Message";
        submitBtn.style.background = Colors.GRADIENT;
        submitBtn.style.color = "white";
        submitBtn.style.border = "none";
        submitBtn.style.padding = "15px 30px";
        submitBtn.style.borderRadius = "8px";
        submitBtn.style.cursor = "pointer";
        submitBtn.style.fontSize = "1.1rem";
        submitBtn.style.fontWeight = "bold";
        submitBtn.style.marginTop = "10px";
        submitBtn.style.width = "100%";
        
        // Result message
        const resultDiv = document.createElement("div");
        resultDiv.id = "contact-result";
        resultDiv.style.marginTop = "20px";
        resultDiv.style.padding = "15px";
        resultDiv.style.borderRadius = "8px";
        resultDiv.style.textAlign = "center";
        resultDiv.style.display = "none";
        
        // Assemble form
        form.append(nameGroup, emailGroup, messageGroup, submitBtn);
        contactForm.append(formTitle, form, resultDiv);
        main.appendChild(contactForm);
        
        // Form validation and submission
        setTimeout(() => {
            const contactFormEl = document.getElementById('contact-form');
            
            if (contactFormEl) {
                contactFormEl.addEventListener('submit', function(e) {
                    e.preventDefault();
                    
                    // Reset errors
                    document.getElementById('name-error').textContent = '';
                    document.getElementById('email-error').textContent = '';
                    document.getElementById('message-error').textContent = '';
                    resultDiv.style.display = 'none';
                    
                    let isValid = true;
                    
                    // Validate name
                    const nameInput = document.getElementById('contact-name');
                    if (!nameInput.value.trim()) {
                        document.getElementById('name-error').textContent = 'Name is required';
                        nameInput.style.borderColor = Colors.DANGER;
                        isValid = false;
                    } else {
                        nameInput.style.borderColor = Colors.PRIMARY + '50';
                    }
                    
                    // Validate email
                    const emailInput = document.getElementById('contact-email');
                    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                    if (!emailInput.value.trim()) {
                        document.getElementById('email-error').textContent = 'Email is required';
                        emailInput.style.borderColor = Colors.DANGER;
                        isValid = false;
                    } else if (!emailRegex.test(emailInput.value)) {
                        document.getElementById('email-error').textContent = 'Please enter a valid email';
                        emailInput.style.borderColor = Colors.DANGER;
                        isValid = false;
                    } else {
                        emailInput.style.borderColor = Colors.PRIMARY + '50';
                    }
                    
                    // Validate message
                    const messageInput = document.getElementById('contact-message');
                    if (!messageInput.value.trim()) {
                        document.getElementById('message-error').textContent = 'Message is required';
                        messageInput.style.borderColor = Colors.DANGER;
                        isValid = false;
                    } else {
                        messageInput.style.borderColor = Colors.PRIMARY + '50';
                    }
                    
                    if (isValid) {
                        // Show success message
                        resultDiv.style.display = 'block';
                        resultDiv.style.background = Colors.ACCENT + '30';
                        resultDiv.style.color = Colors.LIGHT;
                        resultDiv.innerHTML = `
                             <strong>Message Sent Successfully!</strong><br>
                            Thank you, ${nameInput.value}. Your message has been received.
                        `;
                        
                        // Reset form
                        contactFormEl.reset();
                    }
                });
            }
        }, 100);
    }
}

//MENU TOGGLE
let menuOpen = false;

menuBtn.onclick = () => {
    if (menuOpen) {
        menu.style.left = "-280px";
        menuOpen = false;
    } else {
        menu.style.left = "0";
        menuOpen = true;
    }
};

// Close menu when clicking outside
document.addEventListener('click', function(e) {
    if (menuOpen && !menu.contains(e.target) && !menuBtn.contains(e.target)) {
        menu.style.left = "-280px";
        menuOpen = false;
    }
});
showPage("Home");