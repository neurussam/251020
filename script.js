// 학생 데이터 저장
let students = [];

// 페이지 로드 시 실행
window.onload = function() {
    updateDate();
    loadStudents();
    renderStudents();
};

// 현재 날짜 표시
function updateDate() {
    const dateElement = document.getElementById('currentDate');
    const today = new Date();
    const options = { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' };
    dateElement.textContent = today.toLocaleDateString('ko-KR', options);
}

// 로컬 스토리지에서 학생 데이터 불러오기
function loadStudents() {
    const savedStudents = localStorage.getItem('students');
    if (savedStudents) {
        students = JSON.parse(savedStudents);
    }
}

// 로컬 스토리지에 학생 데이터 저장
function saveStudents() {
    localStorage.setItem('students', JSON.stringify(students));
}

// 학생 추가
function addStudent() {
    const nameInput = document.getElementById('studentName');
    const name = nameInput.value.trim();

    if (name === '') {
        alert('학생 이름을 입력해주세요!');
        return;
    }

    // 중복 확인
    if (students.some(student => student.name === name)) {
        alert('이미 등록된 학생입니다!');
        return;
    }

    const student = {
        id: Date.now(),
        name: name,
        status: 'none' // none, present, absent, late
    };

    students.push(student);
    nameInput.value = '';
    saveStudents();
    renderStudents();
}

// 엔터키로 학생 추가
document.addEventListener('DOMContentLoaded', function() {
    const nameInput = document.getElementById('studentName');
    if (nameInput) {
        nameInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                addStudent();
            }
        });
    }
});

// 학생 목록 렌더링
function renderStudents() {
    const listElement = document.getElementById('studentList');
    
    if (students.length === 0) {
        listElement.innerHTML = '<p class="empty-message">등록된 학생이 없습니다. 학생을 추가해주세요.</p>';
        updateStats();
        return;
    }

    listElement.innerHTML = students.map((student, index) => `
        <div class="student-card">
            <div class="student-info">
                <div class="student-number">${index + 1}</div>
                <div class="student-name">${student.name}</div>
            </div>
            <div class="student-actions">
                <button class="status-btn btn-present ${student.status === 'present' ? 'active' : ''}" 
                        onclick="setStatus(${student.id}, 'present')">
                    출석
                </button>
                <button class="status-btn btn-absent ${student.status === 'absent' ? 'active' : ''}" 
                        onclick="setStatus(${student.id}, 'absent')">
                    결석
                </button>
                <button class="status-btn btn-late ${student.status === 'late' ? 'active' : ''}" 
                        onclick="setStatus(${student.id}, 'late')">
                    지각
                </button>
                <button class="btn-delete" onclick="deleteStudent(${student.id})">
                    삭제
                </button>
            </div>
        </div>
    `).join('');

    updateStats();
}

// 출석 상태 설정
function setStatus(id, status) {
    const student = students.find(s => s.id === id);
    if (student) {
        // 같은 상태를 다시 클릭하면 취소
        student.status = student.status === status ? 'none' : status;
        saveStudents();
        renderStudents();
    }
}

// 학생 삭제
function deleteStudent(id) {
    if (confirm('정말로 이 학생을 삭제하시겠습니까?')) {
        students = students.filter(s => s.id !== id);
        saveStudents();
        renderStudents();
    }
}

// 통계 업데이트
function updateStats() {
    document.getElementById('totalStudents').textContent = students.length;
    document.getElementById('presentCount').textContent = students.filter(s => s.status === 'present').length;
    document.getElementById('absentCount').textContent = students.filter(s => s.status === 'absent').length;
    document.getElementById('lateCount').textContent = students.filter(s => s.status === 'late').length;
}

// 전체 초기화
function resetAll() {
    if (confirm('모든 학생과 출석 데이터를 삭제하시겠습니까?')) {
        students = [];
        saveStudents();
        renderStudents();
    }
}

// 전체 출석 처리
function markAllPresent() {
    if (students.length === 0) {
        alert('등록된 학생이 없습니다!');
        return;
    }
    
    students.forEach(student => {
        student.status = 'present';
    });
    saveStudents();
    renderStudents();
}

