
import { db } from '@/db';
import { redirect } from 'next/navigation';
import Link from 'next/link';
/* import type { StaticImageData  } from "next/image";
import Image from "next/image";
import imageDetail from '@/assets/icones/detail.png';
import imageEdit from '@/assets/icones/edit.png';
import imageDelete from '@/assets/icones/delete.png'; */

 

/* const deletePost = async (id: number) => {

    'use server';

 

    await db.article.delete({

      where: {

        id:id

      },

    });

 

    redirect('/gestion');

  }; */

 

export default async function PageGestion () {

    const lesArticles = await db.article.findMany()
    // const articlesSports = await db.info.findMany({where : {categorie : 'Sports'},})
    // const articlesPolitiques = await db.info.findMany({where : {categorie : 'Politiques'},})
    return (
        <div className='container'>
            <div className='text-center font-bold text-3xl'> Page de gestion</div>
            <div className='text-center font-bold text-xl'>Liste des articles</div>
            <hr></hr>
            <Link href='/gestion/ajouter'>Nouvel article</Link> 
            <hr></hr>
            <div >
            <table className="table-auto">
                <thead>
                    <tr>
                        <th className='w-2/3'>Titre</th>
                        <th></th>
                        <th></th>
                        <th></th>
                    </tr>
                </thead>

                <tbody>
                    { lesArticles.map ((article) => (
                        <tr key={article.id}>
                            <td>{article.titre}</td>
                            <td>
                                <Link className='inline-block p-1 border border-gray-300 bg-gray-200 text-gray-700 rounded-lg w-24 text-center' href={`/gestion/${article.id}`}>Détail</Link>
                            </td>
                            <td>
                                <Link className='inline-block p-1 border border-gray-300 bg-gray-200 text-gray-700 rounded-lg w-24 text-center' href={`/gestion/${article.id}/modifier`}>Modifier</Link>
                            </td>
                            <td>
                                <Link className='inline-block p-1 border border-gray-300 bg-gray-200 text-gray-700 rounded-lg w-24 text-center' href={`/gestion/${article.id}/supprimer`}>Supprimer</Link>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
            </div>
        </div>
    )
}

