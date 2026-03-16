document.addEventListener('DOMContentLoaded', () => {
    const diaryInput = document.getElementById('diaryInput');
    const charCount = document.querySelector('.char-count');
    const voiceBtn = document.getElementById('voiceBtn');
    const analyzeBtn = document.getElementById('analyzeBtn');
    const aiResponse = document.getElementById('aiResponse');

    // 캐릭터 카운트 업데이트
    diaryInput.addEventListener('input', () => {
        const length = diaryInput.value.length;
        charCount.textContent = `${length} / 1000`;
        
        if (length > 1000) {
            diaryInput.value = diaryInput.value.substring(0, 1000);
            charCount.style.color = '#ef4444';
        } else {
            charCount.style.color = 'var(--text-secondary)';
        }
    });

    // 분석 요청하기 버튼 클릭 이벤트
    analyzeBtn.addEventListener('click', async () => {
        const content = diaryInput.value.trim();
        
        if (!content) {
            alert('오늘의 일기를 먼저 작성해 주세요.');
            return;
        }

        // 로딩 상태 표시
        analyzeBtn.disabled = true;
        analyzeBtn.innerHTML = '<span class="icon">⏳</span> 분석 중...';
        aiResponse.classList.add('loading');
        aiResponse.innerHTML = '<p class="placeholder-text">AI가 당신의 감정을 분석하고 있습니다...</p>';

        // 시뮬레이션 (2초 대기)
        await new Promise(resolve => setTimeout(resolve, 2000));

        // 결과 표시
        const responses = [
            "오늘 정말 수고 많으셨어요. 힘든 상황 속에서도 꿋꿋하게 하루를 보내신 당신이 대견합니다. 조금만 쉬면서 스스로를 다독여주는 시간을 가져보는 건 어떨까요?",
            "기분 좋은 하루를 보내신 것 같아 저도 기쁘네요! 이 긍정적인 에너지가 내일도 이어지길 바랄게요. 오늘의 행복한 감정을 오랫동안 간직하세요.",
            "차분하게 하루를 마무리하시는 모습이 보기 좋습니다. 복잡한 생각들은 잠시 내려놓고, 편안한 밤 보내시길 바랍니다. 당신은 충분히 잘하고 있어요."
        ];
        
        const randomResponse = responses[Math.floor(Math.random() * responses.length)];
        
        aiResponse.classList.remove('loading');
        aiResponse.innerHTML = `<div class="ai-content">${randomResponse}</div>`;
        
        analyzeBtn.disabled = false;
        analyzeBtn.innerHTML = '<span class="icon">✨</span> 분석 요청하기';
        
        // 스크롤 이동
        aiResponse.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });

    // 음성 입력 버튼 클릭 이벤트 (데모용 알림)
    voiceBtn.addEventListener('click', () => {
        alert('음성 인식 기능은 현재 준비 중입니다. 브라우저의 Web Speech API를 활용해 곧 업데이트될 예정입니다!');
    });
});
