import ImageBanniere from "@/components/ImageBanniere"
import imageinformatique from "@/assets/images/informatique.jpg"

export default function Informatique() {
    return (
        <div>
            <ImageBanniere image={imageinformatique} texteAlt="image informatique"/>
        </div>
    )
}