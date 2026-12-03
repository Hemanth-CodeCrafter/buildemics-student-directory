import {site} from '../lib/db';export default function robots(){return {rules:{userAgent:'*',allow:'/',disallow:['/dashboard','/api/','/login']},sitemap:site()+'/sitemap.xml'}}
