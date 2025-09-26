// Import styles of packages that you've installed.
// All packages except `@mantine/hooks` require styles imports
import '@mantine/core/styles.css';

import { Button, createTheme, MantineProvider, PasswordInput, TextInput } from '@mantine/core';
import { useDevMode } from './hooks/useDevMode';
import DevTool from './Features/dev';
// STYLES
import ClassesInput from './styles/TextInput.module.scss';
import ClassesPasswordInput from './styles/PasswordInput.module.scss';
import ClassesButton from './styles/Button.module.scss';
import '@mantine/tiptap/styles.css';



const theme = createTheme({
    components: {
        TextInput: TextInput.extend({ classNames: ClassesInput }),
        PasswordInput: PasswordInput.extend({ classNames: ClassesPasswordInput }),
        Button: Button.extend({ classNames: ClassesButton })
    }
})

export default function App() {

    const isDevMode = useDevMode();

    return <MantineProvider theme={theme} defaultColorScheme='dark'>
        { isDevMode && <DevTool/> }
    
    </MantineProvider>;
}