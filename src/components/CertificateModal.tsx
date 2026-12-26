import React, { useState } from 'react';
import { X, Award, Star, Printer, Download, Sparkles } from 'lucide-react';
import { PlayerProfile, GradeLevel } from '../types/game';

interface CertificateModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: PlayerProfile;
  onUpdateName: (name: string) => void;
  gradeLevel: GradeLevel;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({
  isOpen,
  onClose,
  profile,
  onUpdateName,
  gradeLevel,
}) => {
  const [studentName, setStudentName] = useState(profile.name || `Ученик ${gradeLevel} класса`);
  const [isEditing, setIsEditing] = useState(false);

  if (!isOpen) return null;

  const handleSaveName = () => {
    setIsEditing(false);
    onUpdateName(studentName);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
      <div className="w-full max-w-2xl bg-white rounded-3xl overflow-hidden shadow-2xl border-4 border-amber-300 flex flex-col max-h-[92vh] animate-in zoom-in-95">
        {/* Header Actions */}
        <div className="bg-slate-50 p-4 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Award className="w-5 h-5 text-amber-500" />
            <span className="font-fun font-bold text-slate-800 text-sm">
              Именная грамота отличника
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="py-1.5 px-3 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-700 text-xs font-bold flex items-center gap-1.5 transition-colors"
            >
              <Printer className="w-4 h-4" />
              <span>Распечатать</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-xl text-slate-500 hover:text-slate-800 hover:bg-slate-200 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Certificate Preview Body */}
        <div className="p-6 sm:p-10 overflow-y-auto flex items-center justify-center bg-slate-100">
          <div className="w-full bg-white rounded-3xl p-8 sm:p-12 border-8 border-double border-amber-400 shadow-xl text-center space-y-6 relative overflow-hidden">
            {/* Corner Decorative Ribbons */}
            <div className="absolute top-0 left-0 w-24 h-24 bg-gradient-to-br from-amber-400 to-transparent -rotate-45 -translate-x-12 -translate-y-12" />
            <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-amber-400 to-transparent rotate-45 translate-x-12 -translate-y-12" />

            {/* Emblem */}
            <div className="w-20 h-20 mx-auto rounded-full bg-amber-100 border-4 border-amber-400 flex items-center justify-center shadow-lg">
              <Award className="w-12 h-12 text-amber-600" />
            </div>

            <div className="space-y-1">
              <span className="text-xs uppercase font-extrabold tracking-widest text-amber-700">
                Министерство Грамотности · {gradeLevel} Класс
              </span>
              <h2 className="text-3xl sm:text-4xl font-fun font-black text-slate-900 tracking-tight">
                ПОЧЁТНАЯ ГРАМОТА
              </h2>
              <p className="text-xs text-slate-500">
                Награждается за отличные успехи в изучении русского языка
              </p>
            </div>

            {/* Student Name */}
            <div className="py-2 border-b-2 border-dashed border-amber-300 max-w-sm mx-auto">
              {isEditing ? (
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    className="w-full text-center font-fun font-black text-2xl text-slate-800 bg-amber-50 rounded-xl px-2 py-1 outline-none border border-amber-300"
                    autoFocus
                  />
                  <button
                    onClick={handleSaveName}
                    className="py-1 px-3 rounded-xl bg-amber-400 text-slate-900 font-bold text-xs"
                  >
                    OK
                  </button>
                </div>
              ) : (
                <div
                  onClick={() => setIsEditing(true)}
                  className="cursor-pointer group flex items-center justify-center gap-2"
                >
                  <span className="text-2xl sm:text-3xl font-fun font-black text-slate-800 group-hover:text-amber-600 transition-colors">
                    {studentName}
                  </span>
                  <span className="text-[10px] text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity">
                    (изменить)
                  </span>
                </div>
              )}
            </div>

            <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
              {gradeLevel === 2
                ? 'За отличное знание правил «ЖИ-ШИ», «ЧА-ЩА», безударных гласных и словарных слов!'
                : gradeLevel === 3
                ? 'За отличное знание непроизносимых согласных, разделительных Ъ и Ь, состава слова и падежей!'
                : 'За отличное знание I и II спряжения глаголов, падежных окончаний 1, 2, 3 склонения и правила -ТСЯ/-ТЬСЯ!'}
            </p>

            {/* Stats Badges */}
            <div className="flex items-center justify-center gap-6 pt-2">
              <div className="flex items-center gap-1.5 text-amber-600 font-fun font-black text-lg">
                <Star className="w-6 h-6 fill-amber-400 text-amber-500" />
                <span>{profile.stars} звёзд</span>
              </div>
              <div className="h-6 w-px bg-slate-200" />
              <div className="text-slate-800 font-fun font-black text-lg">
                Оценка: <span className="text-emerald-600">5+</span>
              </div>
            </div>

            {/* Signatures & Seal */}
            <div className="pt-6 flex items-center justify-between text-xs text-slate-500 max-w-md mx-auto">
              <div>
                <span className="block font-bold text-slate-700">Умный Лисёнок 🦊</span>
                <span>Наставник {gradeLevel} класса</span>
              </div>
              <div className="w-14 h-14 rounded-full border-2 border-dashed border-amber-500 flex items-center justify-center text-[10px] font-black text-amber-700 rotate-12 bg-amber-50 shadow-inner">
                ОТЛИЧНО
              </div>
              <div>
                <span className="block font-bold text-slate-700">Мудрая Сова 🦉</span>
                <span>Главный инспектор</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
