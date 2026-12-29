import type {MetadataRoute} from 'next';
import {getPages} from '@/lib/content';
export default function sitemap():MetadataRoute.Sitemap{const base='https://cc-club.in';const fixed=['','about','events','roadmaps','blog','projects','team','contact'];const pages=fixed.map(p=>({url:`${base}/${p}`,lastModified:new Date()}));const dynamic=[...getPages('events'),...getPages('roadmaps'),...getPages('blog')].map(p=>({url:`${base}/${p.section}/${p.slug}`,lastModified:new Date()}));return [...pages,...dynamic];}
