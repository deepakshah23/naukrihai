import { Button, PasswordInput, rem, TextInput } from "@mantine/core";
import { IconAt, IconLock } from "@tabler/icons-react";
import { Link } from "react-router-dom";

const Login=()=>{
    return(
        <div className="w-1/2 flex flex-col justify-center  px-28 gap-5">
            <div className="text-4xl font-semibold ">Login</div>
            
            <TextInput label="Email" variant="unstyled" withAsterisk placeholder="Your Email" leftSection={<IconAt size={16} />} />
            <PasswordInput variant="unstyled" withAsterisk leftSection={<IconLock style={{ width: rem(18), height: rem(18) }} stroke={1.5} />} label="Password" placeholder="Password" />
            <Button variant="filled" fullWidth autoContrast>Login</Button>
            <div className="mx-auto">Don't Have an account? <Link to="/signup" className="text-bright-sun-400 hover:underline">Sign Up</Link></div>
        </div>
    )
}
export default Login;