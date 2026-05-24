let customers = [
    { name: "Alice", email: "alice@example.com", purchases: [ "laptop" , "iphone", "headphones"]},
    { name: "Bob", email: "bob@example.com", purchases: [ "tablet" , "smartwatch", "speaker" ] },
    { name: "Charlie", email: "charlie@example.com", purchases: [ "apples" , "bananas", "cherries" ] }
];

customers.push({ name: "Jake", email: "jake@example.com", purchases: [ "book", "pencil", "paper" ] });
customers.shift();

customers[0].email = "bobnew@example.com";
customers[1].purchases.push("pencil");