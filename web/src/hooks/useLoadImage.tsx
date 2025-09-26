import {useEffect, useState} from "react";

const loadImage = async (name: string) => {
    try {
        const module = await import(`../../assets/${name}.png`);
        return module.default;
    } catch (err) {
        console.error(`Failed to load image: ${name}`, err);
        return null;
    }
};

interface ImageLoaderProps {
    name: string;
    alt: string;
    className?: string;
}

export function ImageLoader({ name, alt, className }: ImageLoaderProps) {
    const [image, setImagePath] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        loadImage(name).then((path) => {
            setImagePath(path);
            setIsLoading(false);
        });
    }, [name]);

    if (isLoading) {
        return <div>Chargement...</div>;
    }

    if (!image) {
        return <div>Image non trouvée</div>;
    }

    return <img src={`${image}`} alt={alt} className={className} />;
}