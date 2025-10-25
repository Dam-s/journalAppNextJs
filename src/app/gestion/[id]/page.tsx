import { db } from '@/db';
import Link from 'next/link';
import { notFound } from 'next/navigation';

interface idArticle {
    params : Promise<{
        id : string
    }>
}

export default async function DetailArticlePage (props : idArticle) {

    const params = await props.params;
    const unArticle = await db.article.findUnique({
        where : { id : Number(params.id) }
    });

    if (!unArticle) {return notFound();}

    return (
        <div className='p-2'>
            <center className='text-3xl mb-5'>La page de détail</center>
            <div className='font-bold text-xl mb-2'>Titre : {unArticle?.titre}</div>
            <div className='font-semibold mb-2'>Catégorie : {unArticle?.categorie}</div>
            <hr/>
            <div className='text-justify mb-2 mt-2'>{unArticle?.texte}</div>
            <hr />
            <Link href='/gestion'>Retour</Link>
        </div>
    )
}