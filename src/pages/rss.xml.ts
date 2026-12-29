import rss from '@astrojs/rss';import {getCollection} from 'astro:content';
export async function GET(context:any){const posts=await getCollection('blog');return rss({title:'像素农场博客',description:'星露谷风格 Astro 博客实例：鹈鹕镇农场、四季作物与祝尼魔',site:context.site,items:posts.map(p=>({title:p.data.title,description:p.data.description,pubDate:p.data.date,link:`/post/${p.id}/`}))})}
