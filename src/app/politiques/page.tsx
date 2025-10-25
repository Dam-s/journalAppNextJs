import ImageBanniere from "@/components/ImageBanniere"
import imagepolitique from "@/assets/images/Politique.jpg"

export default function Politiques() {
    return (
        <div>
            <ImageBanniere image={imagepolitique} texteAlt="image politique"/>
        </div>
    )
}