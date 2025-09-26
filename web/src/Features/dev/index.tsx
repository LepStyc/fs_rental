import { Button, Divider, Flex, Modal, Stack, Text, useMantineColorScheme } from "@mantine/core";
import { useDisclosure } from '@mantine/hooks';
// import { IconSettings } from '@tabler/icons-react';
import { Config } from "../../messages/messages";



const DevTool = () => {

    const [opened, { open, close }] = useDisclosure(false);

    const handleClick = (action: string, data: unknown) => {
        window.postMessage({ action, data }, "*");
        close();
    }


    const rows = Config.map((row) => (
        <Button variant="light" onClick={() => handleClick(row.action, row.data)} key={row.action}>
            {row.action}
        </Button>
    ))

    const { colorScheme, setColorScheme } = useMantineColorScheme();

    return (
        <>
            <Button
                variant="light"
                size="sm"
                // leftSection={ <IconSettings stroke={1.5}/> }
                style={{
                    position: 'absolute',
                    bottom: 47,
                    right: 47,
                }}
                onClick={open}
            >
                Dev Tool
            </Button>

            <Modal
                opened={opened}
                onClose={close}
                title='Dev tool'
            >
                <Flex>
                    <Text onClick={() => setColorScheme((colorScheme === 'dark') ? 'light' : 'dark')}>{ colorScheme === 'dark' ? 'Clair' : 'Sombre' }</Text>
                    <Divider/>
                </Flex>

                <Stack gap="xs" mt="md">
                    {rows}
                </Stack>
            </Modal>
        </>
    )
}


export default DevTool;