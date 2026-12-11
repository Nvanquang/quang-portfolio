import { Header } from "@/components/Header";
import { Motion } from "@/components/Motion";
import { Hero, Stack, About, Contact } from "@/components/Sections";
import { Work } from "@/components/Work";
import { profile } from "@/data/portfolio";

const person = {"@context":"https://schema.org","@type":"Person",name:profile.name,jobTitle:profile.role,sameAs:[profile.github]};
export default function Home() {
  return <><a className="skip" href="#main">Skip to content</a><Header/>
    <main id="main" tabIndex={-1}><Motion><Hero/><Work/><Stack/><About/><Contact/></Motion></main>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(person)}}/></>;
}
