import React, { useState, useMemo } from 'react';
import { 
  Terminal, Shield, Zap, Skull, 
  Lock, BookOpen, Search, ChevronRight, 
  Cpu, Bug, X, Eye, Server, AlertTriangle, code
} from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('fundamentos');
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchActive, setIsSearchActive] = useState(false);

  // ==========================================
  // 1. LOGICA DE ENLACES INTERNOS (WIKILINKS)
  // ==========================================
  const handleInternalLink = (tabId) => {
    setActiveTab(tabId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const WikiLink = ({ to, label }) => (
    <button 
      onClick={() => handleInternalLink(to)}
      className="text-purple-400 font-bold hover:text-purple-300 underline decoration-purple-500/50 decoration-dashed underline-offset-4 transition-colors"
    >
      {label}
    </button>
  );
// ==========================================
  // COMPONENTE DE EJEMPLO GRAFICO (TERMINAL)
  // ==========================================
  const ExampleBlock = ({ title, code, payload, output }) => (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden my-8 shadow-2xl">
      <div className="bg-slate-800 px-6 py-3 border-b border-slate-700 flex justify-between items-center relative">
        <span className="text-xs font-mono text-purple-400 uppercase tracking-widest">{title}</span>
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse"></div>
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-500"></div>
          <div className="w-2.5 h-2.5 rounded-full bg-green-500"></div>
        </div>
        <div className="absolute inset-x-0 bottom-0 h-1 bg-purple-500 shadow-[0_0_10px_purple]"></div>
      </div>
      
      <div className="p-6 space-y-4">
        {/* BLOQUE DE CODIGO */}
        <div>
          <span className="text-[10px] text-slate-500 uppercase tracking-widest">Código Fuente Vulnerable</span>
          <pre className="p-4 text-xs font-mono text-slate-300 bg-slate-950 rounded-lg overflow-x-auto mt-2 border border-purple-900/30">
            <code>{code}</code>
          </pre>
        </div>

        {/* INYECCION (PAYLOAD) */}
        <div>
          <span className="text-[10px] text-slate-500 uppercase tracking-widest">Input del Atacante (Inyección)</span>
          <div className="p-4 bg-slate-950 text-red-500 font-mono text-xs rounded-lg mt-2 flex items-center gap-3 border border-red-900/40">
            <Skull size={14} className="text-red-600"/> {payload}
          </div>
        </div>

        {/* SALIDA DE TERMINAL */}
        <div>
          <span className="text-[10px] text-slate-500 uppercase tracking-widest">Salida del Servidor (Terminal)</span>
          <div className="p-4 bg-slate-950 text-green-500 font-mono text-xs rounded-lg mt-2 border border-green-900/30">
            {output}
          </div>
        </div>
      </div>
    </div>
  );

  // ==========================================
  // 2. BASE DE DATOS EXTENSA DE LA WIKI
  // ==========================================
  const wikiData = {
    fundamentos: {
      title: "Concepto Core & Causa Raíz",
      icon: BookOpen,
      tags: ["introducción", "teoría", "causa-raíz", "owasp", "intérprete"],
      content: (
        <div className="space-y-6 text-slate-300 font-sans text-base leading-relaxed">
          <p>
            La <strong className="text-purple-400 font-mono">Inyección de Comandos del Sistema Operativo (OS Command Injection)</strong> se posiciona como una de las vulnerabilidades más destructivas dentro del panorama de la seguridad de aplicaciones web, catalogada de forma persistente en los estándares del **OWASP Top 10**. Este vector de ataque permite a un agente malicioso ejecutar instrucciones arbitrarias del sistema operativo directamente en la máquina host que aloja la aplicación afectada.
          </p>
          
          <div className="p-6 border-l-4 border-purple-500 bg-purple-950/20 my-6 rounded-r-xl">
            <h4 className="text-purple-400 font-mono font-black mb-3 flex items-center gap-2 text-sm uppercase tracking-wider">
              <Cpu size={18}/> Determinación de la Causa Raíz
            </h4>
            <p className="text-sm text-slate-300 mb-3">
              La causa raíz subyacente de este fallo es la **ruptura de la frontera entre los datos de control y los datos de usuario**. Ocurre de forma exclusiva cuando una aplicación transfiere datos no confiables y no validados (procedentes de formularios web, parámetros de URL, cookies o cabeceras HTTP) hacia un flujo de ejecución que invoca directamente a un shell del sistema (como `bash` o `sh` en entornos Unix/Linux, o `cmd.exe` en entornos Windows).
            </p>
            <p className="text-sm text-slate-300">
              El intérprete de comandos subyacente de la máquina es incapaz de discriminar de forma inherente qué fragmento de la cadena de texto original correspondía a la instrucción legítima programada por el desarrollador y qué fragmento representa los metacaracteres inyectados por el atacante. Por lo tanto, el shell procesa la entrada completa de manera lineal, otorgando al atacante la capacidad de desviar el flujo lógico diseñado.
            </p>
          </div>

          <h4 className="text-white font-mono font-bold text-lg border-b border-slate-800 pb-2">El Enfoque del Sombrero Morado (Purple Hat)</h4>
          <p>
            Desde la perspectiva de la doctrina del <span className="text-purple-400 font-bold">Sombrero Morado</span>, el análisis de este fallo no se limita a su corrección inmediata. Implica comprender la dualidad de la vulnerabilidad: cómo el <WikiLink to="vectores" label="Red Team" /> mapea y explota la debilidad para medir el alcance técnico del impacto, y cómo el <WikiLink to="prevencion" label="Blue Team" /> orquesta defensas en profundidad para erradicar no solo el síntoma, sino la posibilidad estructural de que la terminal sea invocada inapropiadamente.
          </p>
        </div>
      )
    },
   anatomia: {
      title: "Anatomía Insegura (Ejemplos)",
      icon: Code,
      tags: ["código", "ejemplos-visuales", "php", "nodejs", "shell_exec"],
      content: (
        <div className="space-y-6 text-slate-300 font-sans text-base leading-relaxed">
          <p>
            Para consolidar la comprensión técnica, es imperativo visualizar cómo se ve el código fuente vulnerable y la ejecución de la inyección en tiempo real. Esta sección es una consola interactiva que simula entornos inseguros y la respuesta del servidor host.
          </p>

          <ExampleBlock 
            title="Ejemplo 1: PHP shell_exec (Red Team)"
            code={`<?php
  // Se recibe la IP desde la URL (?ip=127.0.0.1)
  $target_ip = $_GET['ip'];
  
  // VULNERABILIDAD: Concatenación directa al shell de Linux
  echo shell_exec("ping -c 4 " . $target_ip);
?>`}
            payload="curl http://vulnerable-site.app/ping.php?ip=127.0.0.1;whoami"
            output="PING 127.0.0.1 (127.0.0.1) 56(84) bytes of data.
64 bytes from 127.0.0.1: icmp_seq=1 ttl=64 time=0.040 ms
...
uid=33(www-data) gid=33(www-data) groups=33(www-data)"
          />

          <ExampleBlock 
            title="Ejemplo 2: Node.js child_process.exec (Red Team)"
            code={`const { exec } = require('child_process');
const userInput = '...'; // Recibido desde formulario web

// Invocación del shell BASH en Linux
exec(\`ls \${userInput}\`, (error, stdout, stderr) => {
    console.log(stdout);
});`}
            payload="node vulnerable-script.js && cat /etc/passwd"
            output="file1.txt file2.txt file3.js
root:x:0:0:root:/root:/bin/bash
daemon:x:1:1:daemon:/usr/sbin:/usr/sbin/nologin
..."
          />
        </div>
      )
    }, 
    vectores: {
      title: "Vectores de Ataque & Red Team",
      icon: Search,
      tags: ["red-team", "ofensiva", "reconocimiento", "blind", "exfiltración"],
      content: (
        <div className="space-y-6 text-slate-300 font-sans text-base leading-relaxed">
          <p>
            Dentro de las operaciones de seguridad ofensiva, el **Red Team** adopta el rol del atacante con el fin de auditar la resiliencia de la organización. La identificación de un punto de inyección de comandos requiere metodologías sistemáticas de reconocimiento de entradas.
          </p>

          <h4 className="text-red-400 font-mono font-bold text-sm uppercase tracking-wider">&gt;_ Técnicas de Detección del Red Team</h4>
          <ul className="space-y-3 list-none pl-0 text-sm">
            <li className="p-3 bg-slate-900 border-l-2 border-red-500 rounded-r">
              <strong className="text-white block mb-1">Auditoría de Puntos de Entrada Activos:</strong> Rastreo exhaustivo de campos de formularios web, cabeceras personalizadas (`User-Agent`, `X-Forwarded-For`), variables contenidas en peticiones JSON o XML, y parámetros adjuntos a la cadena de consulta (Query Strings).
            </li>
            <li className="p-3 bg-slate-900 border-l-2 border-red-500 rounded-r">
              <strong className="text-white block mb-1">Inyección de Comandos Ciega (Blind OS Injection):</strong> En escenarios reales protegidos, la aplicación no imprime la respuesta del shell en la interfaz web. El Red Team implementa técnicas de *Time-Based Injections*, forzando al servidor a ejecutar comandos de retraso como <code className="text-red-400 font-mono">sleep 15</code>. Si el servidor demora exactamente el tiempo estipulado en responder, el vector queda confirmado de forma matemática.
            </li>
            <li className="p-3 bg-slate-900 border-l-2 border-red-500 rounded-r">
              <strong className="text-white block mb-1">Exfiltración Fuera de Banda (OOB - Out of Band):</strong> Cuando la inyección es ciega y no hay retorno visual, se inyectan comandos que obligan al servidor interno a realizar consultas DNS o peticiones HTTP externas hacia la infraestructura del atacante (por ejemplo, mediante herramientas de interacción como `nslookup` o `curl`), transportando información sensible incrustada en el nombre del subdominio solicitado.
            </li>
          </ul>

          <p className="text-sm">
            Estas metodologías del Red Team obligan a simular escenarios de explotación avanzados, proporcionando al Blue Team la telemetría necesaria para estructurar los esquemas de <WikiLink to="mitigacion" label="Detección y Contención" />.
          </p>
        </div>
      )
    },
    payloads: {
      title: "Payloads, Evasión & Daño Total",
      icon: Skull,
      tags: ["payloads", "daño", "evasión", "rce", "mitos-java"],
      content: (
        <div className="space-y-6 text-slate-300 font-sans text-base leading-relaxed">
          <p>
            El análisis del **Daño** asociado a una inyección de comandos es categórico: representa un escenario de **RCE (Ejecución de Código Remoto)**, traduciéndose en un compromiso absoluto del activo tecnológico.
          </p>

          <div className="p-5 border-2 border-dashed border-red-600 bg-red-950/20 rounded-xl my-4">
            <h4 className="text-red-400 font-mono font-black mb-2 flex items-center gap-2 uppercase text-sm">
              <AlertTriangle size={16}/> Evaluación de Impacto y Daño Crítico
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              Una vez obtenida la inyección, el atacante no se limita a comandos inocuos. Las consecuencias directas incluyen el robo de variables de entorno con credenciales de bases de datos, lectura de archivos protegidos del sistema (`/etc/shadow`), despliegue de *Reverse Shells* (consolas inversas que transfieren el control total del servidor a un puerto remoto controlado por el atacante), denegación de servicios destruyendo directorios raíces (`rm -rf /`), e instalación de persistencia o movimiento lateral dentro del segmento interno de la red corporativa.
            </p>
          </div>

          <h4 className="text-white font-mono font-bold text-sm uppercase tracking-wider mb-3">Sintaxis de Metacaracteres Ofensivos</h4>
          <div className="overflow-x-auto rounded-lg border border-slate-800 text-sm">
            <table className="w-full text-left">
              <thead className="bg-slate-900 text-slate-400 font-mono text-xs uppercase">
                <tr>
                  <th className="p-3 border-b border-slate-800">Metacarácter</th>
                  <th className="p-3 border-b border-slate-800">Mecanismo Técnico (Unix/Windows)</th>
                  <th className="p-3 border-b border-slate-800">Payload Típico</th>
                </tr>
              </thead>
              <tbody className="bg-slate-950/50 text-xs font-mono text-slate-400">
                <tr>
                  <td className="p-3 border-b border-slate-900 text-red-500 font-bold">; / %0a</td>
                  <td className="p-3 border-b border-slate-900">Separador secuencial. Ejecuta el segundo comando inmediatamente.</td>
                  <td className="p-3 border-b border-slate-900">`host ; id`</td>
                </tr>
                <tr>
                  <td className="p-3 border-b border-slate-900 text-red-500 font-bold">&amp;&amp;</td>
                  <td className="p-3 border-b border-slate-900">Operador condicional. Ejecuta el comando secundario si el primero tiene éxito.</td>
                  <td className="p-3 border-b border-slate-900">`host && uname -a`</td>
                </tr>
                <tr>
                  <td className="p-3 border-b border-slate-900 text-red-500 font-bold">|</td>
                  <td className="p-3 border-b border-slate-900">Tubería (Pipe). Redirige la salida estándar como entrada del segundo proceso.</td>
                  <td className="p-3 border-b border-slate-900">`host | cat /etc/passwd`</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h4 className="text-purple-400 font-mono font-bold text-sm uppercase tracking-wider mt-6">Aclaración de OWASP: El Comportamiento en Java</h4>
          <p className="text-sm">
            Es un dogma erróneo en el desarrollo pensar que todos los lenguajes manejan la ejecución igual. **OWASP** destaca que mientras en C/PHP la función `system()` invoca por defecto a `/bin/sh` delegando el parseo de metacaracteres, el método <code className="text-purple-400">Runtime.exec()</code> de **Java** fragmenta el string en un arreglo lexicográfico rígido y ejecuta el proceso directamente *sin levantar un shell intermedio*. Por ende, operadores como `&&` o `|` fallan en Java de forma nativa al ser interpretados como meros argumentos de texto literales del ejecutable raíz.
          </p>
        </div>
      )
    },
    prevencion: {
      title: "Defensa Segura & Blue Team",
      icon: Shield,
      tags: ["blue-team", "defensa", "arquitectura-segura", "whitelisting", "parche"],
      content: (
        <div className="space-y-6 text-slate-300 font-sans text-base leading-relaxed">
          <p>
            El **Blue Team** asume la responsabilidad táctica de blindar la infraestructura corporativa y guiar las prácticas de ingeniería de software seguro. La mitigación definitiva de las inyecciones de comandos requiere la anulación total de las llamadas directas al shell.
          </p>

          <div className="bg-cyan-950/20 border-l-4 border-cyan-500 p-6 rounded-r-xl my-4">
            <h3 className="text-cyan-400 font-mono font-black text-sm uppercase tracking-widest mb-3">La Estrategia de Defensa Principal</h3>
            <p className="text-sm mb-3">
              La contramedida más efectiva consiste en **reemplazar las llamadas del sistema por las API internas nativas del lenguaje de programación**. Si el software requiere manipular archivos, cambiar permisos o interactuar con redes, el desarrollador debe emplear los módulos seguros del ecosistema del framework en lugar de invocar comandos del sistema operativo.
            </p>
          </div>

          <h4 className="text-cyan-500 font-mono font-bold text-sm uppercase tracking-wider mt-6">Estructura Comparativa de Mitigación</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
            <div className="p-4 bg-red-950/10 border border-red-900/30 rounded-lg">
              <span className="text-red-500 block mb-2 font-bold">[❌ IMPRUDENTE - CONCATENACIÓN BASH]</span>
              <code>{`// Inseguro en Node.js
const { exec } = require('child_process');
exec(\`cat \${userInput}\`, (err, out) => { ... });`}</code>
            </div>
            <div className="p-4 bg-cyan-950/10 border border-cyan-900/30 rounded-lg">
              <span className="text-cyan-400 block mb-2 font-bold">[✅ SEGURO - API NATIVA DEL FRAMEWORK]</span>
              <code>{`// Seguro en Node.js (Sin Shell)
const fs = require('fs');
fs.readFile(userInput, 'utf8', (err, data) => { ... });`}</code>
            </div>
          </div>

          <h4 className="text-white font-mono font-bold text-sm uppercase tracking-wider mt-6">Validación por Listas Blancas (Positive Security Model)</h4>
          <p className="text-sm">
            De acuerdo con las especificaciones técnicas de **Imperva**, intentar bloquear caracteres maliciosos mediante "listas negras" es una estrategia ineficaz debido al bypass continuo de filtros. El Blue Team impone un modelo de seguridad positivo: **Listas Blancas (Whitelisting)**. Mediante expresiones regulares estrictas (Regex), se valida que la entrada cumpla forzosamente con el formato esperado (por ejemplo, validando que sea exclusivamente un tipo de dato numérico o una dirección IPv4 estructurada), descartando cualquier petición anómala inmediatamente.
          </p>
        </div>
      )
    },
    mitigacion: {
      title: "Contención de Arquitectura & WAF",
      icon: Zap,
      tags: ["mitigación", "seguridad-perimetral", "waf", "imperva", "rasp"],
      content: (
        <div className="space-y-6 text-slate-300 font-sans text-base leading-relaxed">
          <p>
            Desde el enfoque unificado de arquitectura, se reconoce la posibilidad latente de un fallo en la capa de software. Por ello, el **Blue Team** establece capas de contención perimetral y robustecimiento sistémico para garantizar resiliencia organizativa (Defensa en Profundidad).
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-sans">
            <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
              <h4 className="text-purple-400 font-mono font-bold text-xs uppercase tracking-wider mb-2 flex items-center gap-2">
                <Server size={14}/> Perímetro WAF
              </h4>
              <p className="text-xs text-slate-400">
                Soluciones avanzadas como **Imperva WAF** inspeccionan el tráfico de red de forma bidireccional. Este cortafuegos analiza los payloads entrantes contra bases de datos globales de firmas de ataque y anomalías de comportamiento, neutralizando cadenas maliciosas (como metacaracteres encapsulados u órdenes `/bin/sh`) antes de que impacten los servidores de origen.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
              <h4 className="text-purple-400 font-mono font-bold text-xs uppercase tracking-wider mb-2 flex items-center gap-2">
                <Shield size={14}/> Restricción de Privilegios
              </h4>
              <p className="text-xs text-slate-400">
                Principio fundamental de administración de sistemas: los servicios web (como Apache, Nginx o clústeres de Node.js) **nunca deben ejecutarse con privilegios root o Administrator**. Se les asignan usuarios dedicados del sistema con shells bloqueados (`/usr/sbin/nologin`), asegurando que en caso de un RCE exitoso, el atacante quede aislado en un nivel de privilegios base.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
              <h4 className="text-purple-400 font-mono font-bold text-xs uppercase tracking-wider mb-2 flex items-center gap-2">
                <Eye size={14}/> Tecnología RASP
              </h4>
              <p className="text-xs text-slate-400">
                La Autoprotección de Aplicaciones en Tiempo de Ejecución (RASP), impulsada en entornos de alta seguridad corporativa, inyecta sensores dentro de la propia máquina de ejecución del lenguaje (JVM, Node Runtime). Monitorea activamente si el código intenta invocar un comando inusual hacia el núcleo del sistema, logrando bloquear amenazas avanzadas de día cero (Zero-Day).
              </p>
            </div>
          </div>
        </div>
      )
    }
  };

  // ==========================================
  // 3. MOTOR DE BÚSQUEDA INTERNO DE LA WIKI
  // ==========================================
  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return [];
    const query = searchQuery.toLowerCase();
    
    return Object.entries(wikiData).filter(([key, data]) => {
      return (
        data.title.toLowerCase().includes(query) ||
        data.tags.some(tag => tag.toLowerCase().includes(query))
      );
    }).map(([key, data]) => ({ id: key, title: data.title, icon: data.icon }));
  }, [searchQuery]);

  const SidebarItem = ({ id, label, active }) => {
    const Icon = wikiData[id].icon;
    return (
      <button 
        onClick={() => handleInternalLink(id)}
        className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-300 group
          ${active 
            ? `bg-purple-600/20 border-r-4 border-purple-500 text-purple-100 shadow-[0_0_15px_rgba(168,85,247,0.3)]` 
            : `text-slate-400 hover:bg-slate-800/50 hover:text-purple-300`}`}
      >
        <Icon size={18} className={active ? 'text-purple-400' : 'group-hover:text-purple-400'} />
        <span className="text-sm font-medium tracking-wide text-left">{label}</span>
        {active && <ChevronRight size={14} className="ml-auto animate-pulse" />}
      </button>
    );
  };

  return (
    <div className="min-h-screen bg-slate-950 flex font-mono selection:bg-purple-500/30 text-slate-300">
      
      {/* MENÚ LATERAL DE LA WIKI */}
      <aside className="w-72 bg-slate-900/80 backdrop-blur-md border-r border-purple-900/30 flex flex-col p-6 fixed h-full z-20">
        <div className="flex items-center gap-3 mb-8 px-2 cursor-default">
          <div className="relative">
            <Shield className="text-purple-500" size={32} />
            <div className="absolute inset-0 bg-purple-500 blur-lg opacity-30 animate-pulse"></div>
          </div>
          <div>
            <h2 className="text-xl font-black text-white tracking-tighter uppercase leading-none">Purple<span className="text-purple-500">Wiki</span></h2>
            <p className="text-[10px] text-purple-400/70 font-bold tracking-[0.2em]">CIBERSEGURIDAD</p>
          </div>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto pr-2 custom-scrollbar">
          <div className="text-[10px] font-black text-slate-500 uppercase tracking-[3px] mb-3 mt-4 px-2">I. Fundamentos</div>
          <SidebarItem id="fundamentos" label="Concepto & Raíz" active={activeTab === 'fundamentos'} />
          <SidebarItem id="anatomia" label="Anatomía Insegura" active={activeTab === 'anatomia'} />
          
          <div className="text-[10px] font-black text-red-900/70 uppercase tracking-[3px] mb-3 mt-6 px-2">II. Ofensiva (Red Team)</div>
          <SidebarItem id="vectores" label="Vectores Técnicos" active={activeTab === 'vectores'} />
          <SidebarItem id="payloads" label="Payloads & Daño" active={activeTab === 'payloads'} />
          
          <div className="text-[10px] font-black text-cyan-900/70 uppercase tracking-[3px] mb-3 mt-6 px-2">III. Defensiva (Blue Team)</div>
          <SidebarItem id="prevencion" label="Reglas de Defensa" active={activeTab === 'prevencion'} />
          <SidebarItem id="mitigacion" label="WAF & Arquitectura" active={activeTab === 'mitigacion'} />
        </nav>
      </aside>

      {/* ÁREA CENTRAL DE CONTENIDO CONTROLLER */}
      <main className="ml-72 flex-1 relative min-h-screen flex flex-col w-full max-w-5xl">
        
        {/* BARRA SUPERIOR CON MOTOR DE BÚSQUEDA */}
        <div className="sticky top-0 z-10 bg-slate-950/90 backdrop-blur-md border-b border-slate-900 px-12 py-6 flex justify-between items-center">
          <div className="flex items-center gap-2 text-slate-500 text-xs tracking-widest uppercase">
            <span>Wiki</span> <ChevronRight size={12} /> <span className="text-purple-400">{wikiData[activeTab].title}</span>
          </div>
          
          <div className="relative">
            <div className={`flex items-center bg-slate-900 border transition-colors rounded-full px-4 py-2 w-64 focus-within:w-80 ${isSearchActive ? 'border-purple-500 shadow-[0_0_10px_rgba(168,85,247,0.2)]' : 'border-slate-800'}`}>
              <Search size={14} className={isSearchActive ? 'text-purple-400' : 'text-slate-500'} />
              <input 
                type="text" 
                placeholder="Buscar (ej. OWASP, RCE, Causa)..." 
                className="bg-transparent border-none outline-none text-sm ml-3 w-full text-white placeholder-slate-600"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setIsSearchActive(true)}
                onBlur={() => setTimeout(() => setIsSearchActive(false), 200)}
              />
              {searchQuery && <X size={14} className="text-slate-500 cursor-pointer hover:text-white" onClick={() => setSearchQuery('')} />}
            </div>
            
            {/* Resultados del buscador dinámico */}
            {isSearchActive && searchQuery && (
              <div className="absolute top-full mt-2 w-full bg-slate-900 border border-slate-700 rounded-lg shadow-2xl overflow-hidden py-2 z-50">
                {searchResults.length > 0 ? (
                  searchResults.map(res => {
                    const Icon = res.icon;
                    return (
                      <button 
                        key={res.id} 
                        onClick={() => { handleInternalLink(res.id); setSearchQuery(''); setIsSearchActive(false); }}
                        className="w-full flex items-center gap-3 px-4 py-3 hover:bg-slate-800 text-left text-sm text-slate-300 transition-colors"
                      >
                        <Icon size={14} className="text-purple-500" />
                        {res.title}
                      </button>
                    );
                  })
                ) : (
                  <div className="px-4 py-3 text-sm text-slate-500 text-center">No se encontraron artículos técnicos.</div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* CABECERA DEL ARTÍCULO */}
        <header className="px-12 py-10">
          <h1 className="text-5xl font-black text-white tracking-tighter uppercase mb-2">
            {wikiData[activeTab].title}
          </h1>
          <div className="flex gap-2 mt-4">
            {wikiData[activeTab].tags.map((tag, i) => (
              <span key={i} className="text-[10px] px-2 py-1 bg-slate-900 border border-slate-800 rounded text-slate-400 uppercase tracking-widest">
                #{tag}
              </span>
            ))}
          </div>
        </header>

        {/* TEXTO EN ÁREA CENTRAL */}
        <section className="px-12 pb-20 flex-1 animate-[fadeIn_0.4s_ease-out]">
          <div className="bg-slate-900/30 border border-slate-800 p-8 rounded-2xl shadow-2xl">
            {wikiData[activeTab].content}
          </div>
        </section>

        {/* DETALLE DEL PIE DE PÁGINA */}
        <footer className="px-12 py-8 border-t border-slate-900 text-[10px] text-slate-600 flex justify-between items-center tracking-widest uppercase mt-auto">
          <div>
            <p className="text-slate-500 mb-1">INACAP Valparaíso</p>
            <p>Especialidad: Informática y Ciberseguridad</p>
          </div>
          <div className="text-right">
            <p className="text-purple-500 font-bold mb-1">Michele Andrea Barriga Carrasco</p>
            <p>Análisis Técnico Purple Team // 2026</p>
          </div>
        </footer>
      </main>

      <style>{`
        @keyframes fadeIn { from { opacity: 0; transform: translateY(5px); } to { opacity: 1; transform: translateY(0); } }
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #334155; border-radius: 4px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #a855f7; }
      `}</style>
    </div>
  );
}