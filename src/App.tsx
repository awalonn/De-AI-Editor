import { useState } from 'react';
import { stripAITone, simplifyLanguage, removeClichés, tightenWriting, fixGrammarOnly, rewriteNaturally } from './services/ai/rewriteService';
import { highlightAITells, scanForIssues } from './services/ai/analysisService';
import { generateFBCaption } from './services/ai/socialService';
import { generateArticlePackage } from './services/ai/packagingService';

export default function App() {
  const [draft, setDraft] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [scanResults, setScanResults] = useState('');
  
  // FB Caption State
  const [fbCaptionMode, setFbCaptionMode] = useState('Default Fanpage Caption');
  const [fbCaptionNotes, setFbCaptionNotes] = useState('');
  const [fbIncludeFirstComment, setFbIncludeFirstComment] = useState(false);
  const [fbCaptionResult, setFbCaptionResult] = useState<{ publishing: any; facebook: any; riskier: any } | null>(null);

  // Article Packaging State
  const [packageTitleStyle, setPackageTitleStyle] = useState('Plain News');
  const [packageNotes, setPackageNotes] = useState('');
  const [packageResult, setPackageResult] = useState<{ publishing: any; facebook: any; riskier: any } | null>(null);
  
  const [toggles, setToggles] = useState({
    plainLanguage: true,
    noHype: true,
    noMetaphors: true,
    noReaderAddress: true,
    keepSentenceVariation: true,
    preserveMeaning: true,
    keepImperfections: true,
    entertainmentNewsTone: true,
    fanpageSocialTone: false,
  });

  const addToHistory = (text: string) => {
    if (text && text !== history[0]) {
      setHistory(prev => [text, ...prev].slice(0, 5));
    }
  };

  const handleAction = async (action: () => Promise<string>) => {
    setLoading(true);
    addToHistory(draft);
    const result = await action();
    setDraft(result);
    setLoading(false);
  };

  const handleRewriteNaturally = async () => {
    setLoading(true);
    addToHistory(draft);
    const result = await rewriteNaturally(draft, toggles);
    setDraft(result);
    setLoading(false);
  };

  const handleScanForIssues = async () => {
    setLoading(true);
    const result = await scanForIssues(draft);
    setScanResults(result);
    setLoading(false);
  };

  const handleGenerateFBCaption = async () => {
    setLoading(true);
    const result = await generateFBCaption(draft, fbCaptionMode, fbCaptionNotes, fbIncludeFirstComment);
    setFbCaptionResult(result);
    setLoading(false);
  };

  const handleGeneratePackage = async () => {
    setLoading(true);
    const result = await generateArticlePackage(draft, packageTitleStyle, packageNotes);
    setPackageResult(result);
    setLoading(false);
  };

  const restoreVersion = (text: string) => {
    setDraft(text);
  };

  return (
    <div className="min-h-screen bg-gray-100 text-gray-900 font-sans p-6">
      <header className="max-w-5xl mx-auto mb-8">
        <h1 className="text-3xl font-bold tracking-tight">De-AI Editor</h1>
        <p className="text-gray-600">Remove AI tone. Make it natural, grounded, and human.</p>
      </header>

      <main className="max-w-5xl mx-auto bg-white p-8 rounded-xl shadow-sm border border-gray-200">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-2">
            <textarea
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              className="w-full h-[500px] p-4 border border-gray-300 rounded-md font-mono text-sm"
              placeholder="Paste your AI-generated draft here..."
            />
          </div>

          <div className="space-y-6">
            <div>
              <h2 className="text-sm font-semibold text-gray-900 mb-3">Rewrite Actions</h2>
              <div className="space-y-2">
                <button onClick={handleRewriteNaturally} disabled={loading} className="w-full px-4 py-2 bg-gray-900 text-white rounded-md hover:bg-gray-800 disabled:opacity-50">Rewrite Naturally</button>
                <button onClick={() => handleAction(() => stripAITone(draft))} disabled={loading} className="w-full px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-500 disabled:opacity-50">Strip AI Tone</button>
                <button onClick={() => handleAction(() => simplifyLanguage(draft))} disabled={loading} className="w-full px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-500 disabled:opacity-50">Simplify Language</button>
                <button onClick={() => handleAction(() => removeClichés(draft))} disabled={loading} className="w-full px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-500 disabled:opacity-50">Remove Clichés</button>
                <button onClick={() => handleAction(() => tightenWriting(draft))} disabled={loading} className="w-full px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-500 disabled:opacity-50">Tighten Writing</button>
                <button onClick={() => handleAction(() => fixGrammarOnly(draft))} disabled={loading} className="w-full px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-500 disabled:opacity-50">Fix Grammar Only</button>
                <button onClick={() => handleAction(() => highlightAITells(draft))} disabled={loading} className="w-full px-4 py-2 bg-amber-600 text-white rounded-md hover:bg-amber-500 disabled:opacity-50">Highlight AI Tells</button>
                <button onClick={handleScanForIssues} disabled={loading} className="w-full px-4 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-500 disabled:opacity-50">Scan for Issues</button>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t pt-8">
          <h2 className="text-sm font-semibold text-gray-900 mb-3">Rewrite Toggles</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {Object.entries(toggles).map(([key, value]) => (
              <label key={key} className="flex items-center space-x-2 text-sm text-gray-700">
                <input 
                  type="checkbox" 
                  checked={value} 
                  onChange={() => setToggles(prev => ({ ...prev, [key]: !prev[key] }))}
                  className="rounded border-gray-300 text-gray-900 focus:ring-gray-900"
                />
                <span>{key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}</span>
              </label>
            ))}
          </div>
        </div>
        
        {scanResults && (
          <div className="mt-8 p-4 bg-purple-50 rounded-md border border-purple-100">
            <h3 className="text-lg font-semibold text-purple-900 mb-2">Scan Results</h3>
            <pre className="text-sm text-purple-800 whitespace-pre-wrap">{scanResults}</pre>
          </div>
        )}

        <div className="mt-8 border-t pt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* FB Caption Generator */}
          <div className="space-y-4 p-6 bg-blue-50 rounded-xl border border-blue-100">
            <h2 className="text-lg font-semibold text-blue-900">Facebook Caption Generator</h2>
            
            <div>
              <label className="block text-sm font-medium text-blue-800 mb-1">Caption Mode</label>
              <select 
                value={fbCaptionMode} 
                onChange={(e) => setFbCaptionMode(e.target.value)}
                className="w-full rounded-md border-blue-200 text-sm focus:ring-blue-500 focus:border-blue-500"
              >
                <option>Default Fanpage Caption</option>
                <option>People-style Caption</option>
                <option>Slightly More Curious</option>
                <option>Soft Emotional</option>
                <option>Straight News Post</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-blue-800 mb-1">Caption Notes / Angle (Optional)</label>
              <textarea 
                value={fbCaptionNotes}
                onChange={(e) => setFbCaptionNotes(e.target.value)}
                placeholder="e.g., make it more observational, softer, more curiosity-driven..."
                className="w-full rounded-md border-blue-200 text-sm focus:ring-blue-500 focus:border-blue-500 h-20"
              />
            </div>

            <label className="flex items-center space-x-2 text-sm text-blue-800">
              <input 
                type="checkbox" 
                checked={fbIncludeFirstComment} 
                onChange={(e) => setFbIncludeFirstComment(e.target.checked)}
                className="rounded border-blue-300 text-blue-600 focus:ring-blue-500"
              />
              <span>Include Caption + first comment hook</span>
            </label>

            <button onClick={handleGenerateFBCaption} disabled={loading} className="w-full px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-500 disabled:opacity-50">
              Generate FB Caption
            </button>

            {fbCaptionResult && (
              <div className="mt-4 space-y-4">
                {[
                  { key: 'publishing', label: '1. Best for Publishing (Safest)' },
                  { key: 'facebook', label: '2. Best for Facebook (Social)' },
                  { key: 'riskier', label: '3. Stronger but Riskier (Tension)' }
                ].map(({ key, label }) => (
                  <div key={key} className="p-4 bg-white rounded border border-blue-200 space-y-4">
                    <h3 className="font-bold text-blue-900">{label}</h3>
                    <div>
                      <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Caption</h4>
                      <p className="text-sm text-gray-800 whitespace-pre-wrap">{fbCaptionResult[key as keyof typeof fbCaptionResult].caption}</p>
                    </div>
                    {fbCaptionResult[key as keyof typeof fbCaptionResult].firstComment && (
                      <div>
                        <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">First Comment</h4>
                        <p className="text-sm text-gray-800">{fbCaptionResult[key as keyof typeof fbCaptionResult].firstComment}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Article Packaging Module */}
          <div className="space-y-4 p-6 bg-emerald-50 rounded-xl border border-emerald-100">
            <h2 className="text-lg font-semibold text-emerald-900">Article Packaging Module</h2>
            
            <div>
              <label className="block text-sm font-medium text-emerald-800 mb-1">Title Style</label>
              <select 
                value={packageTitleStyle} 
                onChange={(e) => setPackageTitleStyle(e.target.value)}
                className="w-full rounded-md border-emerald-200 text-sm focus:ring-emerald-500 focus:border-emerald-500"
              >
                <option>Plain News</option>
                <option>Entertainment News</option>
                <option>Fanpage Social</option>
                <option>Editorial Tension</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-emerald-800 mb-1">Packaging Notes (Optional)</label>
              <textarea 
                value={packageNotes}
                onChange={(e) => setPackageNotes(e.target.value)}
                placeholder="e.g., make the social title more emotional, keep SEO title direct..."
                className="w-full rounded-md border-emerald-200 text-sm focus:ring-emerald-500 focus:border-emerald-500 h-20"
              />
            </div>

            <button onClick={handleGeneratePackage} disabled={loading} className="w-full px-4 py-2 bg-emerald-600 text-white rounded-md hover:bg-emerald-500 disabled:opacity-50">
              Generate Article Package
            </button>

            {packageResult && (
              <div className="mt-4 space-y-4">
                {[
                  { key: 'publishing', label: '1. Best for Publishing (Safest)' },
                  { key: 'facebook', label: '2. Best for Facebook (Social)' },
                  { key: 'riskier', label: '3. Stronger but Riskier (Tension)' }
                ].map(({ key, label }) => {
                  const pkg = packageResult[key as keyof typeof packageResult];
                  return (
                    <div key={key} className="p-4 bg-white rounded border border-emerald-200 space-y-3">
                      <h3 className="font-bold text-emerald-900 mb-2">{label}</h3>
                      <div>
                        <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">SEO Title</h4>
                        <p className="text-sm font-medium text-gray-900">{pkg.seoTitle}</p>
                      </div>
                      <div>
                        <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Social Title</h4>
                        <p className="text-sm font-medium text-gray-900">{pkg.socialTitle}</p>
                      </div>
                      <div>
                        <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Subtitle / Dek</h4>
                        <p className="text-sm text-gray-800">{pkg.subtitle}</p>
                      </div>
                      <div>
                        <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">URL Slug</h4>
                        <p className="text-sm text-gray-600 font-mono">{pkg.slug}</p>
                      </div>
                      <div>
                        <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Excerpt</h4>
                        <p className="text-sm text-gray-800">{pkg.excerpt}</p>
                      </div>
                      
                      {(pkg.imageAltText || pkg.mediaLibraryTitle || pkg.imageCaption || pkg.imageDescription) && (
                        <div className="pt-2 border-t border-gray-100 mt-2 space-y-2">
                          <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Image Metadata</h4>
                          {pkg.imageAltText && <p className="text-xs text-gray-600"><span className="font-medium">Alt:</span> {pkg.imageAltText}</p>}
                          {pkg.mediaLibraryTitle && <p className="text-xs text-gray-600"><span className="font-medium">Title:</span> {pkg.mediaLibraryTitle}</p>}
                          {pkg.imageCaption && <p className="text-xs text-gray-600"><span className="font-medium">Caption:</span> {pkg.imageCaption}</p>}
                          {pkg.imageDescription && <p className="text-xs text-gray-600"><span className="font-medium">Desc:</span> {pkg.imageDescription}</p>}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
