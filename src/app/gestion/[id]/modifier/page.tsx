import { db } from '@/db';
import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';

interface idArticle {
    params : Promise<{
        id : string
    }>
}

async function ModifierArticle (formData:FormData) {

    'use server';
    const id        = formData.get('id')        as string;
    const titre     = formData.get('titre')     as string;
    const categorie = formData.get('categorie') as string;
    const texte     = formData.get('texte')     as string;

    await db.article.update({
        where : {
            id : Number(id)
        },
        data : {
            titre : titre,
            categorie : categorie,
            texte : texte
        }
    });
    redirect ('/gestion')  ;
};


export default async function PageModifierArticle(props : idArticle) {
    
    const params = await props.params;
    const unArticle = await db.article.findUnique({
        where : { id : Number(params.id) }
    });

    if (!unArticle) {return notFound();}

    return (
        <div>
            <div>La page de modification</div>
            <hr></hr>
            <form action={ModifierArticle}>
                <div>
                <input type="hidden" id = 'id' name="id" value={unArticle.id} />
                    <input
                    type='text'
                    name = 'titre'
                    className='border-2 rounded p-2 w-2/3 m-2'
                    id='titre'
                    defaultValue={unArticle?.titre} /></div>
                <div><input
                    type='text'
                    name = 'categorie'
                    className='border-2 rounded p-2 w-2/3 m-2'
                    id='categorie'
                    defaultValue={unArticle?.categorie} /></div>
                <div><textarea
                    name = 'texte'
                    rows={10}
                    className='border-2 rounded p-2 w-2/3 m-2'
                    id='texte'
                    defaultValue={unArticle?.texte} /></div>
                <button
                    type='submit'
                    className="border rounded p-2 m-2"
                    >Modifier</button>
            </form>
            <hr></hr>
            <Link href='/gestion'>Retour</Link>
        </div>
    )

}