import { Menu, rem, Switch} from "@mantine/core";
import { IconFileText, IconLogout2, IconMessageCircle, IconMoon, IconMoonStars, IconSettings, IconSun, IconUserCircle } from "@tabler/icons-react";
import { useState } from "react";
import { Link } from "react-router-dom";

const ProfileMenu=()=>{
    const [checked, setChecked] = useState(false);
    const [opened, setOpened] = useState(false);
    const sunIcon = (
        <IconSun
          style={{ width: rem(16), height: rem(16) }}
          stroke={2.5}
          color="yellow"
        />
      );
    
      const moonIcon = (
        <IconMoonStars
          style={{ width: rem(16), height: rem(16) }}
          stroke={2.5}
          color="cyan"
        />
      );
    return(
        <Menu shadow="md" width={200} opened={opened} onChange={setOpened} >
        <Menu.Target>
              <IconSettings width='35' height='35' className="p-1 rounded-full bg-mine-shaft-900" stroke={1.5}/>
          
        </Menu.Target>
  
        <Menu.Dropdown onChange={()=>setOpened(true)}>
            <Link to='/profile'>
          <Menu.Item  leftSection={<IconUserCircle stroke={1} />}>
            Profile
          </Menu.Item>
          </Link>
          <Menu.Item  leftSection={<IconMessageCircle stroke={1} />}>
            Messages
          </Menu.Item>
          <Menu.Item leftSection={<IconFileText stroke={1} />}>
            Resume
          </Menu.Item>
          <Menu.Item rightSection={<Switch  checked={checked}
      onChange={(event) => setChecked(event.currentTarget.checked)} size="md" color="dark.4" onLabel={sunIcon} offLabel={moonIcon} />} leftSection={<IconMoon stroke={1} />}>
            Dark
          </Menu.Item>
  
          <Menu.Divider />
          <Menu.Item leftSection={<IconLogout2 stroke={1} />}
            color="red"
          >
            Logout
          </Menu.Item>
        </Menu.Dropdown>
      </Menu>
  
    )
}
export default ProfileMenu;