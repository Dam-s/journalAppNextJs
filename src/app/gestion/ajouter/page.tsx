import { db } from "@/db"
import { redirect } from "next/navigation"
import Link from "next/link"


export default async function ajoutArticlePage() {
    async function AjoutArticle (formData:FormData) {
    'use server';
    const titre     = formData.get('titre')     as string;
    const categorie = formData.get('categorie') as string;
    const texte     = formData.get('texte')     as string;

    // const unArticle = await db.article.create({
    await db.article.create({
    data: {
        titre     : titre,
        categorie : categorie,
        texte     : texte,
    },
    });
    redirect ('/gestion')  ;
 }

    return (
        <div>
            <div>La page d'ajout d'un article</div>
            
            <form action={AjoutArticle} >
                <div>
                    <input
                    name = 'titre'
                    className='border-2 rounded p-2 w-2/3 m-2'
                    id='titre'
                    placeholder='Titre' />
                </div>

                <div>
                    <input
                        name='categorie'
                        className='border-2 rounded p-2 w-2/3 m-2'
                        id='categorie'
                        placeholder='Catégorie' />
                    </div>

                <div>
                    <textarea
                        name='texte'
                        rows={10}
                        className='border-2 rounded p-2 w-2/3 m-2'
                        id='texte'
                        placeholder='texte' />
                </div>

                <button
                    type='submit'
                    className="border rounded p-2 m-2"
                    >Ajouter</button>

            </form>
            <hr></hr>
            <Link href='/gestion'>Retour</Link>
        </div>
    )
}