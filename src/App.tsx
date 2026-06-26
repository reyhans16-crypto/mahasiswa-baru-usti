/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useRef, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Save, 
  User, 
  CheckCircle2, 
  AlertCircle, 
  Trash2, 
  Database, 
  Play, 
  Info,
  Layers
} from "lucide-react";

// Structure of a saved student entry in our simulated database
interface StudentEntry {
  id: string;
  name: string;
  timestamp: string;
  testCaseType: string;
}

// Structure of the verification result displayed in the Result Box
interface SqaResult {
  type: "success" | "error" | "idle";
  message: string;
  timestamp?: string;
  submittedValue?: string;
}

export default function App() {
  // --- STATE DECLARATIONS ---
  
  // inputValue: stores the current text entered by the user in the input field
  const [inputValue, setInputValue] = useState<string>("");
  
  // sqaResult: stores the feedback message and status to be shown in the SQA Result Box
  const [sqaResult, setSqaResult] = useState<SqaResult>({
    type: "idle",
    message: "Awaiting test execution. Submit a name to verify the system's behavior.",
  });
  
  // savedStudents: simulates a database of saved students to verify persistence during the test session
  const [savedStudents, setSavedStudents] = useState<StudentEntry[]>([]);
  
  // Reference to the text input for auto-focus capability during testing
  const inputRef = useRef<HTMLInputElement>(null);

  // --- CORE LOGIC & EVENT HANDLERS ---

  /**
   * Evaluates the input and processes the SQA save scenario.
   * Clears the input field after execution to prepare for the next test run.
   */
  const processSubmission = () => {
    const rawValue = inputValue;
    const trimmedValue = rawValue.trim();

    // SQA Scenario 1: Input is completely empty (or contains only spaces)
    if (trimmedValue === "") {
      setSqaResult({
        type: "error",
        message: "Error: Data cannot be empty!",
        timestamp: new Date().toLocaleTimeString(),
        submittedValue: `"" (Empty)`,
      });
      // Do not clear the input if it was already blank, but focus it
      setInputValue("");
      inputRef.current?.focus();
      return;
    }

    // Determine input characteristics for SQA analytical reporting
    let testType = "Mixed Alphanumeric";
    if (/^[A-Za-z\s]+$/.test(rawValue)) {
      testType = "Alphabetic Characters Only";
    } else if (/^\d+$/.test(rawValue)) {
      testType = "Numeric Digits Only";
    }

    // SQA Scenario 2: Input contains valid alphanumeric characters/numbers
    setSqaResult({
      type: "success",
      message: `Success: Data '${rawValue}' saved successfully.`,
      timestamp: new Date().toLocaleTimeString(),
      submittedValue: rawValue,
    });

    // Save entry to simulated session database
    const newStudent: StudentEntry = {
      id: Math.random().toString(36).substring(2, 9),
      name: rawValue,
      timestamp: new Date().toLocaleTimeString(),
      testCaseType: testType,
    };

    setSavedStudents((prev) => [newStudent, ...prev]);

    // Scenario 4 requirement: Clear input field to prepare for next test
    setInputValue("");
    
    // Auto-focus back to input for seamless testing workflow
    inputRef.current?.focus();
  };

  /**
   * Handles form submit (triggers either by clicking 'SAVE' or pressing Enter inside the input field)
   */
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault(); // Prevent standard page reload
    processSubmission();
  };

  /**
   * Utility to quickly pre-populate test cases for QA engineers to test specific scenarios
   */
  const loadTestCase = (value: string) => {
    setInputValue(value);
    inputRef.current?.focus();
  };

  /**
   * Clears all simulated database records and resets result box
   */
  const handleClearDatabase = () => {
    setSavedStudents([]);
    setSqaResult({
      type: "idle",
      message: "Database cleared. System state is reset.",
    });
  };

  return (
    <div className="min-h-screen bg-[#0A0A0B] font-sans text-gray-300 flex flex-col justify-between selection:bg-blue-900/40">
      {/* Upper Subtle Branding Stripe */}
      <div className="bg-blue-600 h-1 w-full"></div>

      {/* Main Container Centered Layout */}
      <main className="flex-grow flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-lg bg-[#141417] rounded-2xl shadow-2xl border border-[#232328] overflow-hidden transition-all duration-300 hover:border-[#2d2d35]">
          
          {/* Header Banner */}
          <div className="bg-[#1C1C21] border-b border-[#232328] p-6 text-white text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-500/10 rounded-xl mb-3 border border-blue-500/20">
              <Layers className="w-6 h-6 text-blue-400" />
            </div>
            <h1 className="text-2xl font-bold tracking-tight uppercase text-white" id="app-title">
              Aplikasi MAHASISWA BARU USTI
            </h1>
            <p className="text-gray-500 text-[10px] mt-1 font-mono tracking-widest uppercase">
              SQA Test Environment v1.0.4
            </p>
          </div>

          <div className="p-8 space-y-6">
            
            {/* QA Testing Instruction Header */}
            <div className="bg-blue-950/10 border border-blue-900/30 rounded-xl p-4 flex items-start gap-3">
              <Info className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
              <div className="text-xs text-blue-200/85 leading-relaxed">
                <strong className="text-blue-400">Tester Guidance:</strong> Verify that the &quot;Enter&quot; key triggers the same logic as the &quot;SAVE&quot; button. Ensure result colors match SQA specifications for report screenshots.
              </div>
            </div>

            {/* Input & Form Area */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2.5">
                <label 
                  htmlFor="student-name-input" 
                  className="block text-xs font-semibold text-gray-400 uppercase tracking-wider flex items-center justify-between"
                >
                  <span className="flex items-center gap-1.5">
                    <User className="w-4 h-4 text-gray-500" />
                    Nama calon mahasiswa
                  </span>
                  <span className="text-[10px] font-mono text-gray-600 font-normal">
                    id=&quot;student-name-input&quot;
                  </span>
                </label>
                
                <div className="relative">
                  <input
                    id="student-name-input"
                    ref={inputRef}
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder="Masukkan nama..."
                    className="w-full px-5 py-4 bg-[#0A0A0B] border border-[#2D2D35] rounded-lg text-white placeholder:text-gray-600 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all text-sm font-medium"
                    autoComplete="off"
                    autoFocus
                  />
                  {inputValue && (
                    <button
                      type="button"
                      onClick={() => setInputValue("")}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold px-2 py-1 rounded transition-colors uppercase tracking-wider"
                    >
                      CLEAR
                    </button>
                  )}
                </div>
              </div>

              {/* Save Button */}
              <button
                type="submit"
                id="save-button"
                className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 rounded-lg shadow-lg shadow-blue-900/20 active:bg-blue-700 transition-all uppercase tracking-widest text-sm cursor-pointer flex items-center justify-center gap-2"
              >
                <Save className="w-4 h-4" />
                SAVE
              </button>
            </form>

            {/* SQA Predefined Quick Test Cases (Highly valued by SQA testers) */}
            <div className="space-y-2 pt-1 border-t border-[#232328]">
              <div className="flex items-center justify-between text-[11px] text-gray-500">
                <span className="font-semibold tracking-wider uppercase">Quick Test Scenarios:</span>
                <span className="font-mono text-[10px] text-gray-600">Preset Loader</span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <button
                  type="button"
                  onClick={() => loadTestCase("")}
                  className="p-2.5 border border-[#2D2D35] hover:border-red-500/50 bg-[#0A0A0B] text-gray-400 hover:text-red-400 rounded-lg text-left transition-all font-mono text-[11px] flex justify-between items-center cursor-pointer"
                >
                  <span>1. Empty Input</span>
                  <span className="text-[9px] text-red-500 font-semibold uppercase">[Empty]</span>
                </button>
                <button
                  type="button"
                  onClick={() => loadTestCase("Budi Santoso")}
                  className="p-2.5 border border-[#2D2D35] hover:border-blue-500/50 bg-[#0A0A0B] text-gray-400 hover:text-blue-400 rounded-lg text-left transition-all font-mono text-[11px] flex justify-between items-center cursor-pointer"
                >
                  <span>2. Alphabetic</span>
                  <span className="text-[9px] text-blue-500 font-semibold uppercase">[A-Z]</span>
                </button>
                <button
                  type="button"
                  onClick={() => loadTestCase("987654321")}
                  className="p-2.5 border border-[#2D2D35] hover:border-amber-500/50 bg-[#0A0A0B] text-gray-400 hover:text-amber-400 rounded-lg text-left transition-all font-mono text-[11px] flex justify-between items-center cursor-pointer"
                >
                  <span>3. Numeric Only</span>
                  <span className="text-[9px] text-amber-500 font-semibold uppercase">[0-9]</span>
                </button>
                <button
                  type="button"
                  onClick={() => loadTestCase("Riana Wardani 2026")}
                  className="p-2.5 border border-[#2D2D35] hover:border-emerald-500/50 bg-[#0A0A0B] text-gray-400 hover:text-emerald-400 rounded-lg text-left transition-all font-mono text-[11px] flex justify-between items-center cursor-pointer"
                >
                  <span>4. Alphanumeric</span>
                  <span className="text-[9px] text-emerald-500 font-semibold uppercase">[Mixed]</span>
                </button>
              </div>
            </div>

            {/* SQA CRITICAL ELEMENT: Result/Message Box Area */}
            <div className="space-y-2 pt-2 border-t border-[#232328]">
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Console Output</span>
                <div className="flex gap-1.5">
                  <div className="w-2 h-2 rounded-full bg-[#2D2D35]"></div>
                  <div className="w-2 h-2 rounded-full bg-[#2D2D35]"></div>
                  <div className="w-2 h-2 rounded-full bg-[#2D2D35]"></div>
                </div>
              </div>
              
              <div 
                id="result-box"
                className={`relative rounded-lg p-6 border transition-all duration-300 min-h-32 flex items-center justify-center ${
                  sqaResult.type === "success" 
                    ? "bg-[#050505] border-emerald-500/40 text-emerald-400" 
                    : sqaResult.type === "error"
                      ? "bg-[#050505] border-red-500/40 text-red-400"
                      : "bg-[#050505] border-[#232328] text-gray-500"
                }`}
              >
                {/* Visual Status Indicator Icon */}
                <div className="flex items-start gap-4 w-full">
                  <div className="mt-0.5 shrink-0">
                    {sqaResult.type === "success" && (
                      <CheckCircle2 className="w-6 h-6 text-emerald-500 animate-bounce" />
                    )}
                    {sqaResult.type === "error" && (
                      <AlertCircle className="w-6 h-6 text-red-500 animate-pulse" />
                    )}
                    {sqaResult.type === "idle" && (
                      <Database className="w-6 h-6 text-gray-600" />
                    )}
                  </div>
                  
                  <div className="space-y-2 flex-1 text-left">
                    <p className="text-[10px] font-mono font-bold tracking-widest uppercase opacity-60">
                      {sqaResult.type === "success" && "System Success Output"}
                      {sqaResult.type === "error" && "System Error Output"}
                      {sqaResult.type === "idle" && "System Standby"}
                    </p>
                    
                    <p className={`text-sm font-mono font-medium leading-relaxed tracking-normal ${
                      sqaResult.type === "success" 
                        ? "text-emerald-400" 
                        : sqaResult.type === "error" 
                          ? "text-red-400" 
                          : "text-gray-500 font-sans italic"
                    }`}>
                      {sqaResult.type === "success" ? (
                        <>
                          Success: Data <span className="text-white underline px-1 font-semibold font-mono">{sqaResult.submittedValue}</span> saved successfully.
                        </>
                      ) : (
                        sqaResult.message
                      )}
                    </p>

                    {/* SQA Metadata parameters for detailed report screenshots */}
                    {(sqaResult.type === "success" || sqaResult.type === "error") && (
                      <div className="pt-2.5 mt-2.5 border-t border-[#232328] grid grid-cols-2 gap-x-2 gap-y-1 font-mono text-[9px] text-gray-500 leading-tight">
                        <div>
                          <span className="font-semibold block text-gray-600">INPUT TESTED:</span>
                          <span className="text-gray-400 truncate block font-semibold">{sqaResult.submittedValue}</span>
                        </div>
                        <div>
                          <span className="font-semibold block text-gray-600">TIMESTAMP:</span>
                          <span className="text-gray-400 block font-semibold">{sqaResult.timestamp}</span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* SQA Session Persistence Log */}
            <div className="space-y-2 pt-2 border-t border-[#232328]">
              <div className="flex items-center justify-between text-xs text-gray-500 font-semibold">
                <span className="flex items-center gap-1.5 uppercase tracking-wider text-[11px]">
                  <Database className="w-4 h-4 text-gray-600" />
                  Database Records ({savedStudents.length})
                </span>
                {savedStudents.length > 0 && (
                  <button 
                    type="button"
                    onClick={handleClearDatabase}
                    className="text-[10px] text-red-500 hover:text-red-400 hover:underline flex items-center gap-1 cursor-pointer font-bold"
                  >
                    <Trash2 className="w-3 h-3" />
                    CLEAR ALL
                  </button>
                )}
              </div>

              <div className="bg-[#0A0A0B] border border-[#232328] rounded-xl overflow-hidden max-h-36 overflow-y-auto">
                <AnimatePresence initial={false}>
                  {savedStudents.length === 0 ? (
                    <div className="p-5 text-center text-xs text-gray-600 font-mono italic">
                      No records saved yet in this session database.
                    </div>
                  ) : (
                    <div className="divide-y divide-[#1C1C21] font-mono text-[11px]">
                      {savedStudents.map((student) => (
                        <motion.div 
                          key={student.id}
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          className="p-3 flex items-center justify-between hover:bg-[#141417] transition-colors"
                        >
                          <div className="flex flex-col">
                            <span className="font-bold text-gray-300">{student.name}</span>
                            <span className="text-[9px] text-blue-500 font-semibold uppercase">{student.testCaseType}</span>
                          </div>
                          <span className="text-[9px] text-gray-600">{student.timestamp}</span>
                        </motion.div>
                      ))}
                    </div>
                  )}
                </AnimatePresence>
              </div>
            </div>

          </div>

          {/* Footer Info / Validation Stamp */}
          <div className="px-8 py-4 bg-[#0A0A0B] border-t border-[#1C1C21] text-right flex justify-between items-center">
            <span className="text-[9px] font-mono text-gray-600 uppercase">Aplikasi MAHASISWA BARU USTI</span>
            <span className="text-[9px] font-mono text-gray-600">SECURE_VALIDATION_STAMP: 0x9A2F1B</span>
          </div>
        </div>
      </main>

      {/* Footer Credentials */}
      <footer className="w-full text-center py-4 bg-[#050505] text-gray-600 border-t border-[#141417] text-xs font-mono">
        <p>© 2026 Universitas Sains dan Teknologi Indonesia (USTI)</p>
        <p className="text-[10px] text-gray-700 mt-0.5">QA Verification Portal v1.0.4 • Complies with standard SQA testing procedures</p>
      </footer>
    </div>
  );
}
