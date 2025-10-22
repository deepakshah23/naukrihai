import { Anchor, Button, Checkbox, PasswordInput, rem, TextInput } from "@mantine/core";
import { IconAt, IconLock } from "@tabler/icons-react";
import { Link } from "react-router-dom";


const SignUp=()=>{
    return(
        <div className="w-1/2 flex flex-col justify-center  px-20 gap-5">
            <div className="text-4xl font-semibold ">Create Account</div>
            <TextInput label="Full Name" variant="unstyled" placeholder="Your Name" withAsterisk/>
            <TextInput label="Email" variant="unstyled" withAsterisk placeholder="Your Email" leftSection={<IconAt size={16} />} />
            <PasswordInput variant="unstyled" withAsterisk leftSection={<IconLock style={{ width: rem(18), height: rem(18) }} stroke={1.5} />} label="Password" placeholder="Create Password" />
            <PasswordInput variant="unstyled" withAsterisk leftSection={<IconLock style={{ width: rem(18), height: rem(18) }} stroke={1.5} />} label="Conform Password" placeholder="Conform Password" />
            <Checkbox autoContrast label={<>I accept{' '}<Anchor>terms & conditions</Anchor></>} />
            <Button variant="filled" fullWidth autoContrast>Sign Up</Button>
            <div className="mx-auto">Have an account? <Link to="/login" className="text-bright-sun-400 hover:underline">Login</Link></div>
        </div>
    )
}
export default SignUp;