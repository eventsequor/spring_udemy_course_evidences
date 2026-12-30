const user = {
    username: 'andres',
    email: 'andres@email.com',
    age: 20,
    ranking: 9
}

const detail = (user) => {
    const {username, email} = user;
    console.log(`Username: ${username} - email: ${email}`);
}

detail(user);

const detail2 = ({username, email}) => {
    console.log(`Destructuration2 - Username: ${username} - email: ${email}`);
}

detail2(user);
