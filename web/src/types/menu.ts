export type SettingsProps = {
    header: boolean;
    subtitle: boolean;
    banner: string | null;
    counter: boolean;
}


export interface MenuProps {
    title: string;
    subtitle: string;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    options: any[]
    banner: string | null;
    panels: never[];
}


export interface MenuOptionsProps {
    type: 'button' | 'list' | 'checkbox' | 'separator' | 'panel' | 'percentage';
    label: string;
    description?: string;
    leftLabel?: string;
    rightLabel?: string;
    enabled: boolean;
    submenu?: string;
    Items?: string[] | { label: string; value: string }[];
    Index?: number;
    checked?: boolean;
}