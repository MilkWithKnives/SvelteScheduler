
<!-- AI Analysis Modal -->
{#if showAIModal && aiAnalysis}
<div class="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50 overflow-y-auto" transition:fade onclick={(e) => e.target === e.currentTarget && (showAIModal = false)}>
<div class="bg-white rounded-2xl p-8 max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl my-8" in:fly={{ y: 20, duration: 300 }}>
<h2 class="text-3xl font-bold mb-6">🤖 AI Scheduling Analysis</h2>
<div class="space-y-4">
<div class="bg-blue-50 rounded-lg p-4">
<h3 class="font-medium mb-2">Summary</h3>
<p>{aiAnalysis.aiAnalysis.summary}</p>
</div>
<button onclick={() => showAIModal = false} class="px-6 py-3 bg-blue-600 text-white rounded-lg w-full">Close</button>
</div>
</div>
</div>
{/if}
