
import React from 'react';
import { 
  Shield, 
  Trophy, 
  Coins, 
  Map, 
  Camera, 
  ChevronRight, 
  Zap,
  Target,
  Flame,
  LayoutGrid
} from 'lucide-react';

const LOGO_URL = "https://fortisworkout.org/assets/Img/logo-16.png";

// --- Shared Components ---

const SectionHeader = ({ number, title, subtitle }: { number: string; title: string; subtitle?: string }) => (
  <div className="mb-12 border-l-[12px] border-propaganda-red pl-8">
    <div className="flex items-baseline gap-4">
      <span className="text-4xl md:text-6xl font-black text-fortis-yellow italic">{number}</span>
      <h2 className="text-5xl md:text-8xl font-black uppercase tracking-tighter leading-none">{title}</h2>
    </div>
    {subtitle && <p className="text-xl md:text-2xl font-bold text-white/60 uppercase tracking-[0.2em] mt-2 italic">{subtitle}</p>}
  </div>
);

const ContentBlock = ({ children, title, className = "" }: { children?: React.ReactNode; title?: string; className?: string }) => (
  <div className={`bg-zinc-900/40 border border-zinc-800 p-8 md:p-12 mb-8 ${className}`}>
    {title && <h3 className="text-3xl font-black uppercase mb-8 border-b-2 border-fortis-yellow inline-block pb-2 italic">{title}</h3>}
    {children}
  </div>
);

const HighlightBox = ({ children, color = "red" }: { children?: React.ReactNode; color?: "red" | "yellow" | "black" }) => {
  const bgColor = color === "red" ? "bg-propaganda-red" : color === "yellow" ? "bg-fortis-yellow text-black" : "bg-white text-black";
  return (
    <div className={`p-6 my-6 font-bold uppercase tracking-tight ${bgColor} skew-x-[-2deg]`}>
      <div className="skew-x-[2deg]">{children}</div>
    </div>
  );
};

const ListItem = ({ children }: { children?: React.ReactNode }) => (
  <li className="flex gap-4 items-start mb-4 group">
    <ChevronRight className="text-propaganda-red mt-1 shrink-0 group-hover:translate-x-1 transition-transform" size={20} />
    <div className="text-lg md:text-xl font-bold text-zinc-300 leading-tight uppercase tracking-tight">{children}</div>
  </li>
);

// --- Main App ---

export default function App() {
  return (
    <div className="bg-black text-white selection:bg-fortis-yellow selection:text-black pb-24">
      {/* 0. PORTADA IMPACTO */}
      <section className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden px-6 pt-10">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
        
        <div className="z-10 text-center max-w-5xl">
          <img src={LOGO_URL} alt="Fortis Official Logo" className="h-32 md:h-48 mx-auto mb-8 drop-shadow-[0_0_50px_rgba(255,184,0,0.2)]" />
          <div className="inline-block bg-propaganda-red text-white px-6 py-2 font-black text-xl mb-8 tracking-[0.4em] uppercase">ROUTMAP PARA EL EQUIPO</div>
          <h1 className="text-7xl md:text-[10rem] font-black leading-[0.85] tracking-tighter uppercase italic mb-8">
            HOJA DE RUTA <br />
            <span className="text-fortis-yellow">MAESTRA</span>
          </h1>
          <div className="h-4 w-full bg-white mb-8"></div>
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="text-left">
              <p className="text-2xl font-black uppercase italic">PROYECTO: FORTIS WORKOUT</p>
              <p className="text-lg font-bold text-gray-500 uppercase tracking-widest">LÍDER: BRANDO LANCHEZ</p>
            </div>
            <div className="text-right">
              <p className="text-lg font-bold text-gray-500 uppercase tracking-widest">ENERO 16, 2026</p>
            </div>
          </div>
        </div>
      </section>

      {/* 1. ESTRUCTURA */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <SectionHeader 
          number="01" 
          title="Estructura" 
          subtitle="Esquema Funcional de la Aplicación" 
        />
        
        <ContentBlock title="RPG de la vida real (Calistenia y Crossfit)">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="border-4 border-zinc-800 p-6">
              <h4 className="text-3xl font-black uppercase mb-4 italic text-fortis-yellow">Endurance</h4>
              <p className="text-zinc-400 font-bold uppercase text-sm leading-tight">Circuitos por tiempo o máximas repeticiones (EMOM, AMRAP).</p>
            </div>
            <div className="border-4 border-zinc-800 p-6">
              <h4 className="text-3xl font-black uppercase mb-4 italic text-fortis-yellow">Statics</h4>
              <p className="text-zinc-400 font-bold uppercase text-sm leading-tight">Segundos de mantenimiento (Planche, Front Lever, Human Flag).</p>
            </div>
            <div className="border-4 border-zinc-800 p-6">
              <h4 className="text-3xl font-black uppercase mb-4 italic text-fortis-yellow">Freestyle</h4>
              <p className="text-zinc-400 font-bold uppercase text-sm leading-tight">Rutinas fluidas juzgadas por dificultad, creatividad y ejecución.</p>
            </div>
          </div>
        </ContentBlock>

        <ContentBlock title="Niveles de Usuario">
          <ul className="space-y-4">
            <ListItem><span className="text-fortis-yellow">Recluta (Nivel 1-10):</span> Retos básicos (Pushups, Pullups).</ListItem>
            <ListItem><span className="text-fortis-yellow">Guerrero (Nivel 11-30):</span> Muscle ups, estáticos básicos (Tuck planche).</ListItem>
            <ListItem><span className="text-fortis-yellow">Élite (Nivel 31+):</span> Dinámicos complejos y estáticos Full.</ListItem>
          </ul>
        </ContentBlock>
      </section>

      {/* 2. ROLES */}
      <section className="bg-zinc-900 py-24">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader 
            number="02" 
            title="Gobernanza" 
            subtitle="Roles y Gobernanza de la Comunidad" 
          />
          
          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-6">
              <h4 className="text-3xl font-black uppercase text-fortis-yellow italic border-b-2 border-propaganda-red pb-2">Curadores/Jueces (The Council)</h4>
              <p className="text-zinc-400 font-bold uppercase">Atletas con trayectoria encargados de validar videos. Reciben un sueldo en $FORTIS/HBD. Su palabra es ley en la validez técnica.</p>
              
              <h4 className="text-3xl font-black uppercase text-fortis-yellow italic border-b-2 border-propaganda-red pb-2">Embajadores (Clubes Asociados)</h4>
              <p className="text-zinc-400 font-bold uppercase">Líderes de parques locales que organizan eventos físicos y atraen usuarios a la app. Reciben incentivos por "lote de atletas" activos.</p>
            </div>
            <div className="space-y-6">
              <h4 className="text-3xl font-black uppercase text-white italic border-b-2 border-fortis-yellow pb-2">Marketing & Growth</h4>
              <p className="text-zinc-400 font-bold uppercase">Encargados de la narrativa en redes (X, Instagram, Threads) y de la relación con el DHF.</p>
              
              <h4 className="text-3xl font-black uppercase text-white italic border-b-2 border-fortis-yellow pb-2">Community Manager</h4>
              <p className="text-zinc-400 font-bold uppercase">Mantiene activo el servidor de Discord/comunidad de Hive, resolviendo dudas técnicas sobre las llaves y el token.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. TOKENOMICS */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <SectionHeader 
          number="03" 
          title="Tokenomics" 
          subtitle="Suministro y Uso del Token $FORTIS" 
        />
        
        <ContentBlock title="Uso del Token">
          <div className="grid md:grid-cols-2 gap-x-12 gap-y-8">
            <div className="flex gap-4">
              <Zap className="text-fortis-yellow shrink-0" size={32} />
              <p className="font-bold uppercase tracking-tight text-xl"><span className="text-propaganda-red">Staking:</span> Bloquear $FORTIS para aumentar el "multiplicador de sudor" (ganar más por cada reto).</p>
            </div>
            <div className="flex gap-4">
              <LayoutGrid className="text-fortis-yellow shrink-0" size={32} />
              <p className="font-bold uppercase tracking-tight text-xl"><span className="text-propaganda-red">Marketplace:</span> Comprar equipo oficial en fortisworkout.org con descuento.</p>
            </div>
            <div className="flex gap-4">
              <Shield className="text-fortis-yellow shrink-0" size={32} />
              <p className="font-bold uppercase tracking-tight text-xl"><span className="text-propaganda-red">Governance:</span> Votar qué parques recibirán donaciones de barras o mantenimiento.</p>
            </div>
            <div className="flex gap-4">
              <Coins className="text-fortis-yellow shrink-0" size={32} />
              <p className="font-bold uppercase tracking-tight text-xl"><span className="text-propaganda-red">Entry Fee:</span> Los retos "Pro" requieren un pequeño pago en $FORTIS que alimenta el pozo (Burn/Reward mechanism).</p>
            </div>
          </div>
        </ContentBlock>
      </section>

      {/* 4. POOLS */}
      <section className="bg-zinc-100 text-black py-24">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader 
            number="04" 
            title="Premios" 
            subtitle="Dinámica de los Pools y Premios" 
          />
          
          <div className="grid md:grid-cols-2 gap-12 mb-12">
            <div className="border-8 border-black p-8 bg-white">
              <h4 className="text-4xl font-black uppercase mb-6 italic text-propaganda-red">Pool A: Los Conquistadores (Top 3)</h4>
              <ul className="space-y-4 font-bold uppercase text-lg">
                <li>Inscripción: Gratis (Abierto) o "Premium" (Pago en $FORTIS).</li>
                <li>Premio: 50% del pozo semanal + Insignia NFT de "Rey de la Zona".</li>
                <li className="bg-black text-white p-2 italic">Ejemplo 1000 $FORTIS: 1ro (500), 2do (300), 3ro (200).</li>
              </ul>
            </div>

            <div className="border-8 border-fortis-yellow p-8 bg-white">
              <h4 className="text-4xl font-black uppercase mb-6 italic">Pool B: Pool de Actividad (El resto)</h4>
              <ul className="space-y-4 font-bold uppercase text-lg">
                <li>Condición: Solo por tener el video validado y cumplir la rutina.</li>
                <li>Premio: Reparto equitativo + Voto (Upvote) del equipo de curación en Hive.</li>
                <li className="bg-fortis-yellow text-black p-2 italic">Rentabilidad: Alimentado por la inflación del token y fees de retos pro.</li>
              </ul>
            </div>
          </div>

          <HighlightBox color="yellow">
            RECOMENDACIÓN: Una vez llegues a 500 usuarios activos, puedes segmentar por "Ligas" (Bronce, Plata, Oro) donde cada liga tiene un cupo y un premio proporcional.
          </HighlightBox>
        </div>
      </section>

      {/* 5. ROADMAP */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <SectionHeader 
          number="05" 
          title="Roadmap" 
          subtitle="Roadmap Paso a Paso (Avance Estructurado)" 
        />
        
        <div className="space-y-12">
          {/* F1 */}
          <div className="flex flex-col md:flex-row gap-8 border-b-2 border-zinc-800 pb-8">
            <div className="md:w-1/4">
              <h4 className="text-4xl font-black italic text-propaganda-red uppercase">Fase 1</h4>
              <p className="font-bold text-zinc-500 uppercase">Mes 1</p>
            </div>
            <div className="md:w-3/4">
              <h5 className="text-2xl font-black uppercase italic mb-4">El Manifiesto</h5>
              <ul className="space-y-2">
                <ListItem>Redacción de la Propuesta DHF: Impacto social en parques.</ListItem>
                <ListItem>Lanzamiento de Landing Page: fortisworkout.org con contador.</ListItem>
                <ListItem>Networking: Firmar acuerdos con 3 clubes locales.</ListItem>
              </ul>
            </div>
          </div>

          {/* F2 */}
          <div className="flex flex-col md:flex-row gap-8 border-b-2 border-zinc-800 pb-8">
            <div className="md:w-1/4">
              <h4 className="text-4xl font-black italic text-fortis-yellow uppercase">Fase 2</h4>
              <p className="font-bold text-zinc-500 uppercase">Mes 2-3</p>
            </div>
            <div className="md:w-3/4">
              <h5 className="text-2xl font-black uppercase italic mb-4">El MVP y Token L2</h5>
              <ul className="space-y-2">
                <ListItem>Creación del Token en Hive-Engine/VSC: Configurar staking.</ListItem>
                <ListItem>App Alpha: Subir video y linkear a Hive automáticamente.</ListItem>
                <ListItem>Primer Reto "Génesis": Reto de resistencia básico.</ListItem>
              </ul>
            </div>
          </div>

          {/* F3 */}
          <div className="flex flex-col md:flex-row gap-8 border-b-2 border-zinc-800 pb-8">
            <div className="md:w-1/4">
              <h4 className="text-4xl font-black italic text-propaganda-red uppercase">Fase 3</h4>
              <p className="font-bold text-zinc-500 uppercase">Mes 4-6</p>
            </div>
            <div className="md:w-3/4">
              <h5 className="text-2xl font-black uppercase italic mb-4">Gamificación y Conquista</h5>
              <ul className="space-y-2">
                <ListItem>Mapa de Zonas: Visualización de "Zonas Conquistadas".</ListItem>
                <ListItem>Sistema de Niveles (XP): Progreso físico en el perfil.</ListItem>
                <ListItem>Tienda Integrada: Aceptar $FORTIS por equipo deportivo.</ListItem>
              </ul>
            </div>
          </div>

          {/* F4 */}
          <div className="flex flex-col md:flex-row gap-8">
            <div className="md:w-1/4">
              <h4 className="text-4xl font-black italic text-fortis-yellow uppercase">Fase 4</h4>
              <p className="font-bold text-zinc-500 uppercase">Mes 6+</p>
            </div>
            <div className="md:w-3/4">
              <h5 className="text-2xl font-black uppercase italic mb-4">Escalamiento</h5>
              <ul className="space-y-2">
                <ListItem>Torneos Internacionales: Retos entre países.</ListItem>
                <ListItem>Publicidad Externa: Marcas de suplementos pagando ranking.</ListItem>
                <ListItem>Fondos publicitarios para recompra de $FORTIS.</ListItem>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* FRAUDE / SEGURIDAD */}
      <section className="bg-propaganda-red py-24">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader 
            number="!!" 
            title="Seguridad" 
            subtitle="La Prueba de Esfuerzo (Antifraude)" 
          />
          
          <ContentBlock className="bg-black border-none text-white">
            <h4 className="text-4xl font-black uppercase mb-8 italic text-fortis-yellow">¿Cómo evitas el fraude?</h4>
            <div className="grid md:grid-cols-2 gap-12">
              <div className="border-l-4 border-fortis-yellow pl-6">
                <h5 className="text-2xl font-black uppercase mb-2">Protocolo de Video</h5>
                <p className="font-bold uppercase text-zinc-400">El video debe empezar con el atleta diciendo una "palabra clave" semanal o mostrando un código en su celular para evitar videos viejos o robados.</p>
              </div>
            </div>
          </ContentBlock>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="pt-24 pb-12 border-t-8 border-fortis-yellow bg-zinc-950">
        <div className="max-w-7xl mx-auto px-6 flex flex-col items-center">
          <img src={LOGO_URL} alt="Fortis Official" className="h-24 mb-12 drop-shadow-[0_0_30px_rgba(255,184,0,0.1)]" />
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 w-full text-center border-y-2 border-zinc-800 py-12 mb-12">
            <div>
              <p className="text-fortis-yellow font-black text-2xl italic">ESTRATEGIA</p>
              <p className="font-bold text-gray-500 uppercase text-xs">EQUIPO</p>
            </div>
            <div>
              <p className="text-white font-black text-2xl italic">CALISTENIA</p>
              <p className="font-bold text-gray-500 uppercase text-xs">RPG</p>
            </div>
            <div>
              <p className="text-propaganda-red font-black text-2xl italic">HIVE</p>
              <p className="font-bold text-gray-500 uppercase text-xs">BLOCKCHAIN</p>
            </div>
            <div>
              <p className="text-white font-black text-2xl italic">CONQUISTA</p>
              <p className="font-bold text-gray-500 uppercase text-xs">GLOBAL</p>
            </div>
          </div>
          
          <p className="text-gray-500 font-bold uppercase tracking-[0.5em] text-sm mb-4">© 2026 FORTIS WORKOUT | HOJA DE RUTA MAESTRA</p>
          <div className="flex gap-4 items-center">
            <div className="h-1 w-12 bg-propaganda-red"></div>
            <p className="text-fortis-yellow font-black uppercase tracking-widest text-lg italic">PRESENTACIÓN DE BRANDO LANCHEZ</p>
            <div className="h-1 w-12 bg-propaganda-red"></div>
          </div>
        </div>
      </footer>
    </div>
  );
}
