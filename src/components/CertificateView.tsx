import { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { Award, Printer, X } from 'lucide-react';
import { Course, UserProgress } from '../types/curriculum';
import { getAllLessonsForCourse } from '../data/courses';

const CLAU_NOM = 'ateneu_nom_certificat';

/** Codi curt i estable per identificar el certificat (no és cap segell oficial). */
function codiCertificat(text: string): string {
  let h = 5381;
  for (let i = 0; i < text.length; i++) h = ((h << 5) + h + text.charCodeAt(i)) >>> 0;
  const base = h.toString(36).toUpperCase().padStart(7, '0');
  return `ATN-${base.slice(0, 4)}-${base.slice(4)}`;
}

function dataLlarga(iso: string): string {
  const d = iso ? new Date(iso) : new Date();
  return d.toLocaleDateString('ca', { day: 'numeric', month: 'long', year: 'numeric' });
}

export function useCourseCompletion(course: Course, progress: UserProgress) {
  return useMemo(() => {
    const lessons = getAllLessonsForCourse(course);
    const records = lessons.map((l) => progress.completedLessons[l.lesson.id]).filter(Boolean);
    const total = lessons.length;
    const completed = records.length;
    const minutes = lessons.reduce((s, l) => s + (l.lesson.durationMinutes || 0), 0);
    const accuracy = records.length
      ? Math.round(records.reduce((s, r) => s + (r?.bestAccuracy ?? 0), 0) / records.length)
      : 0;
    const finishedAt = records.reduce((last, r) => (r && r.completedAt > last ? r.completedAt : last), '');
    return { total, completed, remaining: total - completed, isComplete: total > 0 && completed === total, minutes, accuracy, finishedAt };
  }, [course, progress.completedLessons]);
}

interface CertificateViewProps {
  course: Course;
  progress: UserProgress;
  onClose: () => void;
}

function Certificat({ course, nom, data, hores, precisio, llicons, codi }: {
  course: Course;
  nom: string;
  data: string;
  hores: number;
  precisio: number;
  llicons: number;
  codi: string;
}) {
  return (
    <div className="certificat" style={{ ['--accent' as string]: course.accentColor }}>
      <div className="certificat-marc">
        <div className="certificat-cap">
          <img src="./icon.svg" alt="" width={52} height={52} />
          <div>
            <p className="certificat-marca">Ateneu</p>
            <p className="certificat-lema">Formació lliure en català · /mehillana</p>
          </div>
        </div>

        <p className="certificat-tipus">Certificat d’aprofitament</p>
        <p className="certificat-intro">Es fa constar que</p>
        <p className="certificat-nom">{nom || 'El teu nom'}</p>
        <p className="certificat-intro">ha completat amb èxit el curs</p>
        <p className="certificat-curs">
          <span>{course.code}</span> {course.title}
        </p>
        <p className="certificat-dept">{course.department} · {course.level}</p>

        <dl className="certificat-dades">
          <div><dt>Lliçons</dt><dd>{llicons}</dd></div>
          <div><dt>Dedicació aproximada</dt><dd>{hores} h</dd></div>
          <div><dt>Encert mitjà</dt><dd>{precisio}%</dd></div>
          <div><dt>Data</dt><dd>{data}</dd></div>
        </dl>

        <div className="certificat-peu">
          <div>
            <p className="certificat-signatura">Etienne González Zárate</p>
            <p className="certificat-carrec">Fundador de /mehillana</p>
          </div>
          <div className="certificat-codi">
            <p>Codi {codi}</p>
            <p>Ateneu és una plataforma d’aprenentatge lliure. Aquest certificat reconeix l’esforç fet i no és un títol oficial.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function CertificateView({ course, progress, onClose }: CertificateViewProps) {
  const info = useCourseCompletion(course, progress);
  const [nom, setNom] = useState(() => {
    try { return localStorage.getItem(CLAU_NOM) || ''; } catch { return ''; }
  });

  useEffect(() => {
    try { localStorage.setItem(CLAU_NOM, nom); } catch { /* sense espai */ }
  }, [nom]);

  useEffect(() => {
    const tecla = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', tecla);
    return () => document.removeEventListener('keydown', tecla);
  }, [onClose]);

  const data = dataLlarga(info.finishedAt);
  const hores = Math.max(1, Math.round(info.minutes / 60));
  const codi = codiCertificat(`${nom.trim().toLowerCase()}|${course.id}|${info.finishedAt.slice(0, 10)}`);
  const props = { course, nom: nom.trim(), data, hores, precisio: info.accuracy, llicons: info.total, codi };

  const imprimeix = () => {
    const titolAbans = document.title;
    document.title = `Certificat Ateneu — ${course.code} — ${nom.trim() || 'alumne'}`;
    document.body.classList.add('imprimint-certificat');
    const acaba = () => {
      document.body.classList.remove('imprimint-certificat');
      document.title = titolAbans;
      window.removeEventListener('afterprint', acaba);
    };
    window.addEventListener('afterprint', acaba);
    window.print();
    setTimeout(acaba, 1500);
  };

  return (
    <>
      <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-slate-900/50 p-4 backdrop-blur-sm sm:items-center" role="dialog" aria-modal="true" aria-labelledby="titol-certificat">
        <div className="w-full max-w-4xl rounded-2xl bg-white p-5 shadow-2xl sm:p-7">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 id="titol-certificat" className="font-display flex items-center gap-2 text-xl font-bold text-slate-900">
                <Award className="h-5 w-5" style={{ color: course.accentColor }} /> El teu certificat
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Escriu el nom tal com vols que hi surti. Després imprimeix-lo o desa’l en PDF (a la finestra d’impressió, tria «Desa com a PDF»).
              </p>
            </div>
            <button type="button" onClick={onClose} className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900" aria-label="Tanca">
              <X className="h-5 w-5" />
            </button>
          </div>

          <img src={`${import.meta.env.BASE_URL}il/ateneu-certificat.webp`} alt="" width={900} height={636} className="mx-auto mt-4 w-full max-w-[240px] rounded-lg" />
          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-end">
            <label className="flex-1 text-sm font-semibold text-slate-700">
              Nom i cognoms
              <input
                value={nom}
                onChange={(e) => setNom(e.target.value)}
                maxLength={60}
                autoFocus
                placeholder="p. ex. Etienne González Zárate"
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 font-normal text-slate-900 outline-none focus:border-slate-900"
              />
            </label>
            <button
              type="button"
              onClick={imprimeix}
              disabled={!nom.trim()}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Printer className="h-4 w-4" /> Imprimeix o desa en PDF
            </button>
          </div>

          <div className="certificat-previsual mt-5">
            <Certificat {...props} />
          </div>
        </div>
      </div>
      {createPortal(<div id="certificat-imprimible"><Certificat {...props} /></div>, document.body)}
    </>
  );
}
