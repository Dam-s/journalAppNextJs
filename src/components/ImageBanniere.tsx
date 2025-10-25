import type {StaticImageData} from "next/image"
import  Image  from "next/image"

interface monImage {
    image : StaticImageData;
    texteAlt : string;
}

export default function ImageBanniere(props : monImage) {
    return (
        <Image className="w-full h-20"
        src={props.image}
        alt={props.texteAlt}
        />
    )
}