const branchData = {
    '东北区': ['黑吉分公司', '内蒙古分公司', '沈阳分公司'],
    '华北区': ['北京分公司', '北京战略客户部', '济南分公司', '青岛分公司', '石家庄分公司', '天津分公司'],
    '西北区': ['兰州分公司', '太原分公司', '西安分公司', '新疆分公司', '郑州分公司'],
    '西南区': ['成都分公司', '贵阳分公司', '昆明分公司', '南宁分公司', '重庆分公司'],
    '华东区': ['杭州分公司', '合肥分公司', '南京分公司', '上海分公司', '苏州分公司', '武汉分公司'],
    '华南区': ['福州分公司', '广州分公司', '海南分公司', '南昌分公司', '深圳分公司', '长沙分公司']
};

let formData = {
    judgeName: '',
    studentName: '',
    region: '',
    branch: ''
};

function saveRatingRecord(ratingData) {
    let ratingRecords = JSON.parse(localStorage.getItem('ratingRecords') || '[]');
    ratingRecords.push(ratingData);
    localStorage.setItem('ratingRecords', JSON.stringify(ratingRecords));
}

function getRatingRecords() {
    return JSON.parse(localStorage.getItem('ratingRecords') || '[]');
}

function clearRatingRecords() {
    localStorage.removeItem('ratingRecords');
}

document.addEventListener('DOMContentLoaded', function() {
    const currentPage = window.location.pathname.split('/').pop();
    
    if (currentPage === 'index.html' || currentPage === '') {
        initHomePage();
    } else if (currentPage === 'scene.html') {
        initScenePage();
    } else if (currentPage === 'speech.html') {
        initSpeechPage();
    } else if (currentPage === 'oral.html') {
        initOralPage();
    } else if (currentPage === 'records.html') {
        initRecordsPage();
    }
});

function initHomePage() {
    const regionSelect = document.getElementById('region');
    const branchSelect = document.getElementById('branch');
    const form = document.getElementById('infoForm');
    
    regionSelect.addEventListener('change', function() {
        const selectedRegion = this.value;
        updateBranchOptions(selectedRegion);
        clearError('region');
    });
    
    const judgeNameInput = document.getElementById('judgeName');
    const studentNameInput = document.getElementById('studentName');
    
    judgeNameInput.addEventListener('input', function() {
        clearError('judgeName');
    });
    
    studentNameInput.addEventListener('input', function() {
        clearError('studentName');
    });
    
    branchSelect.addEventListener('change', function() {
        clearError('branch');
    });
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        if (validateForm()) {
            formData.judgeName = judgeNameInput.value.trim();
            formData.studentName = studentNameInput.value.trim();
            formData.region = regionSelect.value;
            formData.branch = branchSelect.value;
            
            sessionStorage.setItem('formData', JSON.stringify(formData));
            window.location.href = 'scene.html';
        }
    });
}

function updateBranchOptions(region) {
    const branchSelect = document.getElementById('branch');
    
    if (!region) {
        branchSelect.innerHTML = '<option value="">请先选择所属大区</option>';
        branchSelect.disabled = true;
        return;
    }
    
    const branches = branchData[region] || [];
    branchSelect.innerHTML = '<option value="">请选择所属分公司</option>';
    
    branches.forEach(branch => {
        const option = document.createElement('option');
        option.value = branch;
        option.textContent = branch;
        branchSelect.appendChild(option);
    });
    
    branchSelect.disabled = false;
}

function validateForm() {
    let isValid = true;
    
    const judgeName = document.getElementById('judgeName').value.trim();
    const studentName = document.getElementById('studentName').value.trim();
    const region = document.getElementById('region').value;
    const branch = document.getElementById('branch').value;
    
    if (!judgeName) {
        showError('judgeName', '请输入评委姓名');
        document.getElementById('judgeName').classList.add('error');
        isValid = false;
    }
    
    if (!studentName) {
        showError('studentName', '请输入学员姓名');
        document.getElementById('studentName').classList.add('error');
        isValid = false;
    }
    
    if (!region) {
        showError('region', '请选择所属大区');
        document.getElementById('region').classList.add('error');
        isValid = false;
    }
    
    if (!branch) {
        showError('branch', '请选择所属分公司');
        document.getElementById('branch').classList.add('error');
        isValid = false;
    }
    
    return isValid;
}

function showError(fieldId, message) {
    const errorElement = document.getElementById(fieldId + 'Error');
    if (errorElement) {
        errorElement.textContent = message;
    }
}

function clearError(fieldId) {
    const errorElement = document.getElementById(fieldId + 'Error');
    if (errorElement) {
        errorElement.textContent = '';
    }
    const inputElement = document.getElementById(fieldId);
    if (inputElement) {
        inputElement.classList.remove('error');
    }
}

function initScenePage() {
    const savedData = sessionStorage.getItem('formData');
    
    if (!savedData) {
        alert('请先填写基本信息');
        window.location.href = 'index.html';
        return;
    }
    
    formData = JSON.parse(savedData);
    
    document.getElementById('displayJudgeName').textContent = formData.judgeName;
    document.getElementById('displayStudentName').textContent = formData.studentName;
    document.getElementById('displayRegion').textContent = formData.region;
    document.getElementById('displayBranch').textContent = formData.branch;
    
    document.getElementById('speechScene').addEventListener('click', function() {
        window.location.href = 'speech.html';
    });
    
    document.getElementById('oralScene').addEventListener('click', function() {
        window.location.href = 'oral.html';
    });
    
    document.getElementById('recordsScene').addEventListener('click', function() {
        window.location.href = 'records.html';
    });
    
    document.getElementById('backToHome').addEventListener('click', function() {
        window.location.href = 'index.html';
    });
}

const commentData = {
    tool: {
        excellent: "教具齐全先进，应用娴熟得当",
        good: "准备较充分，使用基本合理",
        average: "用具欠齐全，应用不够熟练",
        poor: "准备严重不足，无法正常使用"
    },
    style: {
        excellent: "仪表端庄大方，声情并茂动人",
        good: "举止得体，语速音量控制尚可",
        average: "仪态一般，语速或音量欠妥",
        poor: "形象散漫，声音不清或不当"
    },
    thinking: {
        excellent: "逻辑严密清晰，重难点精准突出",
        good: "条理较清楚，重点基本能把握",
        average: "思路略显混乱，重点不够突出",
        poor: "逻辑混乱不清，完全没有重点"
    },
    expression: {
        excellent: "表达精准流畅，言简意赅有力",
        good: "语言较通顺，表述基本准确",
        average: "偶有卡顿啰嗦，用词偶有偏差",
        poor: "词不达意，冗长晦涩难懂"
    },
    control: {
        excellent: "节奏张弛有度，互动热烈高效",
        good: "时间把控尚可，互动基本顺畅",
        average: "节奏略显拖沓，互动欠缺活力",
        poor: "时间失控，气氛沉闷无互动"
    },
    ppt: {
        excellent: "内容精准无误，排版精美专业",
        good: "内容基本正确，排版较为规范",
        average: "偶有错漏，排版略显杂乱",
        poor: "错误较多，排版混乱难读"
    },
    familiarity: {
        excellent: "材料烂熟于心，运用挥洒自如",
        good: "内容掌握较好，偶有查阅资料",
        average: "熟悉度一般，频繁依赖讲义",
        poor: "明显照本宣科，内容生疏错误"
    },
    coverage: {
        excellent: "要点全覆盖，讲解深入透彻",
        good: "主要内容覆盖，讲解较为完整",
        average: "覆盖有遗漏，讲解深度不足",
        poor: "大量要点缺失，讲解严重不全"
    }
};

function getCommentByScore(score) {
    if (score >= 90) {
        return 'excellent';
    } else if (score >= 80) {
        return 'good';
    } else if (score >= 60) {
        return 'average';
    } else {
        return 'poor';
    }
}

function initSpeechPage() {
    const savedData = sessionStorage.getItem('formData');
    
    if (!savedData) {
        alert('请先填写基本信息');
        window.location.href = 'index.html';
        return;
    }
    
    formData = JSON.parse(savedData);
    
    document.getElementById('displayJudgeName').textContent = formData.judgeName;
    document.getElementById('displayStudentName').textContent = formData.studentName;
    
    const form = document.getElementById('speechRatingForm');
    const totalScoreElement = document.getElementById('speechTotalScore');
    
    const scoreFields = [
        { scoreId: 'toolScore', commentId: 'toolComment', type: 'tool' },
        { scoreId: 'styleScore', commentId: 'styleComment', type: 'style' },
        { scoreId: 'thinkingScore', commentId: 'thinkingComment', type: 'thinking' },
        { scoreId: 'expressionScore', commentId: 'expressionComment', type: 'expression' },
        { scoreId: 'controlScore', commentId: 'controlComment', type: 'control' },
        { scoreId: 'pptScore', commentId: 'pptComment', type: 'ppt' },
        { scoreId: 'familiarityScore', commentId: 'familiarityComment', type: 'familiarity' },
        { scoreId: 'coverageScore', commentId: 'coverageComment', type: 'coverage' }
    ];
    
    scoreFields.forEach(field => {
        const scoreInput = document.getElementById(field.scoreId);
        const commentTextarea = document.getElementById(field.commentId);
        
        scoreInput.addEventListener('input', function() {
            validateScoreInput(this);
            updateComment(this.value, commentTextarea, field.type);
            calculateTotalScore();
        });
        
        scoreInput.addEventListener('blur', function() {
            validateScoreInput(this);
        });
    });
    
    document.getElementById('speechBackToScene').addEventListener('click', function() {
        window.location.href = 'scene.html';
    });
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        if (validateSpeechForm()) {
            const submitButton = document.getElementById('submitButton');
            submitButton.disabled = true;
            submitButton.classList.add('loading');
            submitButton.textContent = '提交中...';
            
            const scoreData = {
                type: 'speech',
                judgeName: formData.judgeName,
                studentName: formData.studentName,
                region: formData.region,
                branch: formData.branch,
                scores: {
                    tool: document.getElementById('toolScore').value,
                    style: document.getElementById('styleScore').value,
                    thinking: document.getElementById('thinkingScore').value,
                    expression: document.getElementById('expressionScore').value,
                    control: document.getElementById('controlScore').value,
                    ppt: document.getElementById('pptScore').value,
                    familiarity: document.getElementById('familiarityScore').value,
                    coverage: document.getElementById('coverageScore').value
                },
                totalScore: totalScoreElement.textContent,
                comments: {
                    tool: document.getElementById('toolComment').value,
                    style: document.getElementById('styleComment').value,
                    thinking: document.getElementById('thinkingComment').value,
                    expression: document.getElementById('expressionComment').value,
                    control: document.getElementById('controlComment').value,
                    ppt: document.getElementById('pptComment').value,
                    familiarity: document.getElementById('familiarityComment').value,
                    coverage: document.getElementById('coverageComment').value
                },
                timestamp: new Date().toLocaleString()
            };
            
            setTimeout(() => {
                console.log('演讲评分数据:', scoreData);
                saveRatingRecord(scoreData);
                alert('演讲评分提交成功！\n平均分：' + totalScoreElement.textContent);
                window.location.href = 'scene.html';
            }, 1000);
        }
    });
    
    function validateScoreInput(input) {
        const value = parseInt(input.value);
        const errorElement = document.getElementById(input.id + 'Error');
        
        if (isNaN(value)) {
            errorElement.textContent = '请输入有效的分数';
            input.classList.add('error');
            return false;
        } else if (value < 0 || value > 100) {
            errorElement.textContent = '分数必须在0-100之间';
            input.classList.add('error');
            return false;
        } else {
            errorElement.textContent = '';
            input.classList.remove('error');
            return true;
        }
    }
    
    function updateComment(score, textarea, type) {
        const scoreValue = parseInt(score);
        if (isNaN(scoreValue)) {
            textarea.value = '';
            return;
        }
        
        const commentLevel = getCommentByScore(scoreValue);
        textarea.value = commentData[type][commentLevel];
        textarea.classList.add('auto-filled');
        
        setTimeout(() => {
            textarea.classList.remove('auto-filled');
        }, 500);
    }
    
    function calculateTotalScore() {
        let total = 0;
        let count = 0;
        scoreFields.forEach(field => {
            const value = parseInt(document.getElementById(field.scoreId).value);
            if (!isNaN(value)) {
                total += value;
                count++;
            }
        });
        const average = count > 0 ? (total / count).toFixed(1) : 0;
        totalScoreElement.textContent = average;
    }
    
    function validateSpeechForm() {
        let isValid = true;
        
        scoreFields.forEach(field => {
            const input = document.getElementById(field.scoreId);
            if (!validateScoreInput(input)) {
                isValid = false;
            }
        });
        
        return isValid;
    }
}

function initRecordsPage() {
    const recordsTableBody = document.getElementById('recordsTableBody');
    const noRecordsDiv = document.getElementById('noRecords');
    const searchInput = document.getElementById('searchInput');
    const exportButton = document.getElementById('exportExcel');
    const clearButton = document.getElementById('clearRecords');
    const modal = document.getElementById('detailModal');
    const closeModal = document.getElementById('closeModal');
    const backToScene = document.getElementById('backToScene');
    
    let allRecords = getRatingRecords();
    
    function renderRecords(records) {
        recordsTableBody.innerHTML = '';
        
        if (records.length === 0) {
            noRecordsDiv.style.display = 'block';
            return;
        }
        
        noRecordsDiv.style.display = 'none';
        
        records.forEach((record, index) => {
            const row = document.createElement('tr');
            const typeText = record.type === 'speech' ? '演讲评分' : '口试评分';
            
            row.innerHTML = `
                <td>${index + 1}</td>
                <td>${typeText}</td>
                <td>${record.judgeName}</td>
                <td>${record.studentName}</td>
                <td>${record.region}</td>
                <td>${record.branch}</td>
                <td><strong>${record.totalScore}</strong></td>
                <td>${record.timestamp}</td>
                <td>
                    <button class="btn-view" onclick="viewRecord(${index})">查看</button>
                    <button class="btn-delete" onclick="deleteRecord(${index})">删除</button>
                </td>
            `;
            recordsTableBody.appendChild(row);
        });
    }
    
    renderRecords(allRecords);
    
    searchInput.addEventListener('input', function() {
        const searchTerm = this.value.toLowerCase();
        const filteredRecords = allRecords.filter(record => 
            record.judgeName.toLowerCase().includes(searchTerm) ||
            record.studentName.toLowerCase().includes(searchTerm)
        );
        renderRecords(filteredRecords);
    });
    
    exportButton.addEventListener('click', function() {
        if (allRecords.length === 0) {
            alert('暂无评分记录可导出');
            return;
        }
        exportToExcel(allRecords);
    });
    
    clearButton.addEventListener('click', function() {
        if (allRecords.length === 0) {
            alert('暂无评分记录可清空');
            return;
        }
        
        if (confirm('确定要清空所有评分记录吗？此操作不可恢复。')) {
            clearRatingRecords();
            allRecords = [];
            renderRecords(allRecords);
            alert('评分记录已清空');
        }
    });
    
    closeModal.addEventListener('click', function() {
        modal.style.display = 'none';
    });
    
    window.addEventListener('click', function(event) {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    });
    
    backToScene.addEventListener('click', function() {
        window.location.href = 'scene.html';
    });
    
    window.viewRecord = function(index) {
        const record = allRecords[index];
        const modalTitle = document.getElementById('modalTitle');
        const modalBody = document.getElementById('modalBody');
        
        modalTitle.textContent = record.type === 'speech' ? '演讲评分详情' : '口试评分详情';
        
        let detailHTML = `
            <div class="detail-item">
                <div class="detail-label">评委姓名</div>
                <div class="detail-value">${record.judgeName}</div>
            </div>
            <div class="detail-item">
                <div class="detail-label">学员姓名</div>
                <div class="detail-value">${record.studentName}</div>
            </div>
            <div class="detail-item">
                <div class="detail-label">所属大区</div>
                <div class="detail-value">${record.region}</div>
            </div>
            <div class="detail-item">
                <div class="detail-label">所属分公司</div>
                <div class="detail-value">${record.branch}</div>
            </div>
            <div class="detail-item">
                <div class="detail-label">平均分</div>
                <div class="detail-value" style="font-size: 24px; color: #f39c12; font-weight: bold;">${record.totalScore}</div>
            </div>
            <div class="detail-item">
                <div class="detail-label">评分时间</div>
                <div class="detail-value">${record.timestamp}</div>
            </div>
        `;
        
        if (record.type === 'speech') {
            detailHTML += `
                <h3>评分明细</h3>
                <div class="score-list">
                    <div class="score-item">
                        <strong>培训用具准备与应用</strong>
                        <span>分数：${record.scores.tool}</span>
                    </div>
                    <div class="score-item">
                        <strong>台风：仪表仪态、语速、语调、音量</strong>
                        <span>分数：${record.scores.style}</span>
                    </div>
                    <div class="score-item">
                        <strong>授课思路：思路清晰、重点突出</strong>
                        <span>分数：${record.scores.thinking}</span>
                    </div>
                    <div class="score-item">
                        <strong>表达能力：流畅、简炼、准确</strong>
                        <span>分数：${record.scores.expression}</span>
                    </div>
                    <div class="score-item">
                        <strong>控场能力：授课时间、节奏、气氛，灵活应变、互动沟通</strong>
                        <span>分数：${record.scores.control}</span>
                    </div>
                    <div class="score-item">
                        <strong>培训 PPT 质量：准确性、排版</strong>
                        <span>分数：${record.scores.ppt}</span>
                    </div>
                    <div class="score-item">
                        <strong>培训材料熟悉度</strong>
                        <span>分数：${record.scores.familiarity}</span>
                    </div>
                    <div class="score-item">
                        <strong>培训要点讲解覆盖度</strong>
                        <span>分数：${record.scores.coverage}</span>
                    </div>
                </div>
                <h3 style="margin-top: 20px;">评价说明</h3>
                <div class="detail-item">
                    <div class="detail-value" style="white-space: pre-wrap;">${record.comments.tool}</div>
                </div>
                <div class="detail-item">
                    <div class="detail-value" style="white-space: pre-wrap;">${record.comments.style}</div>
                </div>
                <div class="detail-item">
                    <div class="detail-value" style="white-space: pre-wrap;">${record.comments.thinking}</div>
                </div>
                <div class="detail-item">
                    <div class="detail-value" style="white-space: pre-wrap;">${record.comments.expression}</div>
                </div>
                <div class="detail-item">
                    <div class="detail-value" style="white-space: pre-wrap;">${record.comments.control}</div>
                </div>
                <div class="detail-item">
                    <div class="detail-value" style="white-space: pre-wrap;">${record.comments.ppt}</div>
                </div>
                <div class="detail-item">
                    <div class="detail-value" style="white-space: pre-wrap;">${record.comments.familiarity}</div>
                </div>
                <div class="detail-item">
                    <div class="detail-value" style="white-space: pre-wrap;">${record.comments.coverage}</div>
                </div>
            `;
        } else {
            detailHTML += `
                <h3>问题与评分明细</h3>
                <div class="score-list">
                    <div class="score-item">
                        <strong>问题 1</strong>
                        <span>分数：${record.scores.score1}</span>
                    </div>
                    <div class="score-item">
                        <strong>问题 2</strong>
                        <span>分数：${record.scores.score2}</span>
                    </div>
                    <div class="score-item">
                        <strong>问题 3</strong>
                        <span>分数：${record.scores.score3}</span>
                    </div>
                    <div class="score-item">
                        <strong>问题 4</strong>
                        <span>分数：${record.scores.score4}</span>
                    </div>
                    <div class="score-item">
                        <strong>问题 5</strong>
                        <span>分数：${record.scores.score5}</span>
                    </div>
                </div>
                <h3 style="margin-top: 20px;">问题内容</h3>
                <div class="detail-item">
                    <div class="detail-value" style="white-space: pre-wrap;">${record.questions.question1 || '未填写'}</div>
                </div>
                <div class="detail-item">
                    <div class="detail-value" style="white-space: pre-wrap;">${record.questions.question2 || '未填写'}</div>
                </div>
                <div class="detail-item">
                    <div class="detail-value" style="white-space: pre-wrap;">${record.questions.question3 || '未填写'}</div>
                </div>
                <div class="detail-item">
                    <div class="detail-value" style="white-space: pre-wrap;">${record.questions.question4 || '未填写'}</div>
                </div>
                <div class="detail-item">
                    <div class="detail-value" style="white-space: pre-wrap;">${record.questions.question5 || '未填写'}</div>
                </div>
                <h3 style="margin-top: 20px;">评价说明</h3>
                <div class="detail-item">
                    <div class="detail-value" style="white-space: pre-wrap;">${record.comments.comment1}</div>
                </div>
                <div class="detail-item">
                    <div class="detail-value" style="white-space: pre-wrap;">${record.comments.comment2}</div>
                </div>
                <div class="detail-item">
                    <div class="detail-value" style="white-space: pre-wrap;">${record.comments.comment3}</div>
                </div>
                <div class="detail-item">
                    <div class="detail-value" style="white-space: pre-wrap;">${record.comments.comment4}</div>
                </div>
                <div class="detail-item">
                    <div class="detail-value" style="white-space: pre-wrap;">${record.comments.comment5}</div>
                </div>
            `;
        }
        
        modalBody.innerHTML = detailHTML;
        modal.style.display = 'block';
    };
    
    window.deleteRecord = function(index) {
        if (confirm('确定要删除这条评分记录吗？')) {
            allRecords.splice(index, 1);
            localStorage.setItem('ratingRecords', JSON.stringify(allRecords));
            renderRecords(allRecords);
            alert('评分记录已删除');
        }
    };
    
    function exportToExcel(records) {
        // 1. 数据整合：同一评委对同一学员的演讲与口试评分合并
        const mergedData = {};
        
        records.forEach(record => {
            const key = `${record.judgeName}_${record.studentName}`;
            if (!mergedData[key]) {
                mergedData[key] = {
                    judgeName: record.judgeName,
                    studentName: record.studentName,
                    region: record.region,
                    branch: record.branch,
                    speechScore: null,
                    oralScore: null,
                    speechDetails: null,
                    oralDetails: null,
                    timestamp: new Date().toLocaleString()
                };
            }
            
            if (record.type === 'speech') {
                mergedData[key].speechScore = parseFloat(record.totalScore);
                mergedData[key].speechDetails = {
                    scores: record.scores,
                    comments: record.comments
                };
            } else if (record.type === 'oral') {
                mergedData[key].oralScore = parseFloat(record.totalScore);
                mergedData[key].oralDetails = {
                    questions: record.questions,
                    scores: record.scores,
                    comments: record.comments
                };
            }
        });
        
        // 2. 生成CSV内容
        let csvContent = '\uFEFF';
        
        // 列标题
        csvContent += '序号,评委姓名,学员姓名,所属大区,所属分公司,演讲评分,口试评分,总平均分,';
        
        // 演讲评分维度
        csvContent += '培训用具准备与应用分数,培训用具准备与应用评语,台风分数,台风评语,授课思路分数,授课思路评语,表达能力分数,表达能力评语,控场能力分数,控场能力评语,PPT质量分数,PPT质量评语,材料熟悉度分数,材料熟悉度评语,要点覆盖度分数,要点覆盖度评语,';
        
        // 口试评分维度
        csvContent += '问题1分数,问题1评语,问题1内容,问题2分数,问题2评语,问题2内容,问题3分数,问题3评语,问题3内容,问题4分数,问题4评语,问题4内容,问题5分数,问题5评语,问题5内容\n';
        
        // 数据行
        let index = 1;
        Object.values(mergedData).forEach(item => {
            // 计算总平均分
            const totalScore = (item.speechScore !== null && item.oralScore !== null) 
                ? ((item.speechScore * 0.6) + (item.oralScore * 0.4)).toFixed(2) 
                : 'N/A';
            
            // 基本信息
            let row = `${index++},${item.judgeName},${item.studentName},${item.region},${item.branch},${item.speechScore || 'N/A'},${item.oralScore || 'N/A'},${totalScore},`;
            
            // 演讲评分维度
            if (item.speechDetails) {
                const speech = item.speechDetails;
                row += `${speech.scores.tool || 'N/A'},"${speech.comments.tool || ''}",`;
                row += `${speech.scores.style || 'N/A'},"${speech.comments.style || ''}",`;
                row += `${speech.scores.thinking || 'N/A'},"${speech.comments.thinking || ''}",`;
                row += `${speech.scores.expression || 'N/A'},"${speech.comments.expression || ''}",`;
                row += `${speech.scores.control || 'N/A'},"${speech.comments.control || ''}",`;
                row += `${speech.scores.ppt || 'N/A'},"${speech.comments.ppt || ''}",`;
                row += `${speech.scores.familiarity || 'N/A'},"${speech.comments.familiarity || ''}",`;
                row += `${speech.scores.coverage || 'N/A'},"${speech.comments.coverage || ''}",`;
            } else {
                // 填充空值
                row += 'N/A,"",N/A,"",N/A,"",N/A,"",N/A,"",N/A,"",N/A,"",N/A,"",';
            }
            
            // 口试评分维度
            if (item.oralDetails) {
                const oral = item.oralDetails;
                for (let i = 1; i <= 5; i++) {
                    row += `${oral.scores[`score${i}`] || 'N/A'},"${oral.comments[`comment${i}`] || ''}","${oral.questions[`question${i}`] || ''}",`;
                }
            } else {
                // 填充空值
                for (let i = 1; i <= 5; i++) {
                    row += 'N/A,"","",';
                }
            }
            
            // 移除最后一个逗号并添加换行
            row = row.replace(/,$/, '');
            csvContent += row + '\n';
        });
        
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        const url = URL.createObjectURL(blob);
        
        link.setAttribute('href', url);
        link.setAttribute('download', `评分记录_${new Date().toLocaleDateString('zh-CN').replace(/\//g, '-')}.csv`);
        link.style.visibility = 'hidden';
        
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }
}

const oralCommentData = {
    excellent: "原理精通，熟悉临床场景，问题解决能力强，实战经验丰富",
    good: "专业知识扎实，应用场景较熟悉，问题解决思路合理，有一定案例积累",
    average: "了解基础概念，但细节掌握不足，应用认知浅显，问题分析片面表面，案例储备不足",
    poor: "对原理一知半解，对临床场景不熟悉，问题处理缺乏逻辑，缺乏实际经验"
};

function getOralCommentByScore(score) {
    if (score >= 90) {
        return 'excellent';
    } else if (score >= 80) {
        return 'good';
    } else if (score >= 60) {
        return 'average';
    } else {
        return 'poor';
    }
}

function initOralPage() {
    const savedData = sessionStorage.getItem('formData');
    
    if (!savedData) {
        alert('请先填写基本信息');
        window.location.href = 'index.html';
        return;
    }
    
    formData = JSON.parse(savedData);
    
    document.getElementById('displayJudgeName').textContent = formData.judgeName;
    document.getElementById('displayStudentName').textContent = formData.studentName;
    
    const form = document.getElementById('oralRatingForm');
    const totalScoreElement = document.getElementById('oralTotalScore');
    
    const questionFields = [
        { questionId: 'question1', scoreId: 'score1', commentId: 'comment1' },
        { questionId: 'question2', scoreId: 'score2', commentId: 'comment2' },
        { questionId: 'question3', scoreId: 'score3', commentId: 'comment3' },
        { questionId: 'question4', scoreId: 'score4', commentId: 'comment4' },
        { questionId: 'question5', scoreId: 'score5', commentId: 'comment5' }
    ];
    
    questionFields.forEach(field => {
        const scoreInput = document.getElementById(field.scoreId);
        const commentTextarea = document.getElementById(field.commentId);
        
        scoreInput.addEventListener('input', function() {
            validateOralScoreInput(this);
            updateOralComment(this.value, commentTextarea);
            calculateOralTotalScore();
        });
        
        scoreInput.addEventListener('blur', function() {
            validateOralScoreInput(this);
        });
    });
    
    document.getElementById('oralBackToScene').addEventListener('click', function() {
        window.location.href = 'scene.html';
    });
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        if (validateOralForm()) {
            const submitButton = document.getElementById('submitOralButton');
            submitButton.disabled = true;
            submitButton.classList.add('loading');
            submitButton.textContent = '提交中...';
            
            const scoreData = {
                type: 'oral',
                judgeName: formData.judgeName,
                studentName: formData.studentName,
                region: formData.region,
                branch: formData.branch,
                questions: {
                    question1: document.getElementById('question1').value,
                    question2: document.getElementById('question2').value,
                    question3: document.getElementById('question3').value,
                    question4: document.getElementById('question4').value,
                    question5: document.getElementById('question5').value
                },
                scores: {
                    score1: document.getElementById('score1').value,
                    score2: document.getElementById('score2').value,
                    score3: document.getElementById('score3').value,
                    score4: document.getElementById('score4').value,
                    score5: document.getElementById('score5').value
                },
                totalScore: totalScoreElement.textContent,
                comments: {
                    comment1: document.getElementById('comment1').value,
                    comment2: document.getElementById('comment2').value,
                    comment3: document.getElementById('comment3').value,
                    comment4: document.getElementById('comment4').value,
                    comment5: document.getElementById('comment5').value
                },
                timestamp: new Date().toLocaleString()
            };
            
            setTimeout(() => {
                console.log('口试评分数据:', scoreData);
                saveRatingRecord(scoreData);
                alert('口试评分提交成功！\n平均分：' + totalScoreElement.textContent);
                window.location.href = 'scene.html';
            }, 1000);
        }
    });
    
    function validateOralScoreInput(input) {
        const value = parseInt(input.value);
        const errorElement = document.getElementById(input.id + 'Error');
        
        if (isNaN(value)) {
            errorElement.textContent = '请输入有效的分数';
            input.classList.add('error');
            return false;
        } else if (value < 0 || value > 100) {
            errorElement.textContent = '分数必须在0-100之间';
            input.classList.add('error');
            return false;
        } else {
            errorElement.textContent = '';
            input.classList.remove('error');
            return true;
        }
    }
    
    function updateOralComment(score, textarea) {
        const scoreValue = parseInt(score);
        if (isNaN(scoreValue)) {
            textarea.value = '';
            return;
        }
        
        const commentLevel = getOralCommentByScore(scoreValue);
        textarea.value = oralCommentData[commentLevel];
        textarea.classList.add('auto-filled');
        
        setTimeout(() => {
            textarea.classList.remove('auto-filled');
        }, 500);
    }
    
    function calculateOralTotalScore() {
        let total = 0;
        let count = 0;
        questionFields.forEach(field => {
            const value = parseInt(document.getElementById(field.scoreId).value);
            if (!isNaN(value)) {
                total += value;
                count++;
            }
        });
        const average = count > 0 ? (total / count).toFixed(1) : 0;
        totalScoreElement.textContent = average;
    }
    
    function validateOralForm() {
        let isValid = true;
        
        questionFields.forEach(field => {
            const input = document.getElementById(field.scoreId);
            if (!validateOralScoreInput(input)) {
                isValid = false;
            }
        });
        
        return isValid;
    }
}