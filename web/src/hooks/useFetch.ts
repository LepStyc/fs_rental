interface WindowWithResourceName extends Window {
    GetParentResourceName?: () => string;
}


export const eventFetch = async <T>(eventName: string, data?: unknown): Promise<T> => {
    
    const options = {
        method: 'post',
        headers: {
            'Content-Type': 'application/json; charset=UTF-8',
        },
        body: JSON.stringify(data)
    }

    const resourceName = (window as WindowWithResourceName).GetParentResourceName ? (window as WindowWithResourceName).GetParentResourceName!() : 'nui-frame-app';
    
    const resp = await fetch(`https://${resourceName}/${eventName}`, options);
    

    const respFormated: T = await resp.json();

    return respFormated;
}