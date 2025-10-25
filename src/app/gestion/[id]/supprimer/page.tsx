import { db } from '@/db';
import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';

interface idArticle {
    params : Promise<{
        id : string
    }>
}

async function SupprimerArticle (formData:FormData) {

    'use server';
    const id = formData.get('id') as string;

    await db.article.delete({
        where : {
            id : Number(id)
        }
    });
    redirect ('/gestion')  ;
};


export default async function PageSupprimerArticle(props : idArticle) {

    const params = await props.params;
    const lArticle = await db.article.findUnique({
        where : { id : Number(params.id) }
    });

    if (!lArticle) {return notFound();}

    return (
        <div>
            La page de suppression d'un article :
            <hr></hr>
            <center className='m-10 border bg-slate-100 rounded-lg h-40 w-2/3'>
                <div className="mt-10">
                    Voulez-vous supprimer l'article : {lArticle?.titre} ?
                </div>
                <form action={SupprimerArticle}>
                    <input type="hidden" id = 'id' name="id" value={lArticle?.id} />
                    <button className='p-3 mt-5 border rounded-xl bg-black text-white' type='reset'>Annuler</button>
                    <button className='p-3 underline' type="submit">Supprimer</button>
                </form>
            </center>
            <Link className='inline-block p-1 border border-gray-300 bg-gray-200 text-gray-700 rounded-lg w-24 text-center' href='/gestion'>Retour</Link>
        </div>
    )

}