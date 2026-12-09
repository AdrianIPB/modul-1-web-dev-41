/* USING for... in loop */

const user = {
    username: 'Manuel',
    email: 'email.com'
};

for(let key in user){
    console.log(key); //only calls the property/key, not the value.
    console.log(user[key]); //user[username] -> user[email]
}

