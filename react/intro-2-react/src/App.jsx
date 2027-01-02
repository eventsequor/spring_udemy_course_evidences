import { Title } from "./components/Title";
import { UserDetail } from "./components/UserDetail";
import { Boot } from "./components/Boot";

export const App = ({user, id, email, boot, title}) => {
    return (
        <>
            <Title title={title}/>
            <UserDetail id={id} user={user}/>
            <div>Email: {email}</div>
            <Boot boot={boot}/>
        </>
    );
}