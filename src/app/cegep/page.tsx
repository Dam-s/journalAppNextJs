import ImageBanniere from "@/components/ImageBanniere"
import imagecegep from "@/assets/images/cegep.jpg"

export default function Cegep() {
    return (
        <div>
            <ImageBanniere image = {imagecegep} texteAlt="cégep"/>
        </div>
    )
}