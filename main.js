const isJapanPoint = name => {
    const regJapaneseplace = /[\p{sc=Hiragana}\p{sc=Han}]/u;
    return regJapaneseplace.test(name);
}

const serviceStatus = {
    "徒歩": "平常どおり疲れます",
    "水泳": "クラゲの影響で遅れが出ています",
};

// 同じ区間なら毎回同じ日数になるよう、地名の文字コードから決める
const getRequiredDays = (from, to, transportation) => {
    const sum = [...(from + to)].reduce((acc, char) => acc + char.codePointAt(0), 0);
    const days = sum % 30 + 1;
    return transportation === "水泳" ? days * 10 : days;
}

const searchTransfer = () => {
    const pointStr = document.querySelector("textarea").value;
    const pointArray = pointStr.split("\n").map((point) => point.trim()).filter(point => point !== "");
    if(pointArray.length < 2){
        alert("不正な入力です。")
        return;
    }
    //const text = pointArray.filter(point => point !== "") .join("\n| (徒歩)\n");
    let text = "";
    let totalDays = 0;
    const usedTransportations = new Set();
    for(let i=0; i<pointArray.length; i+=1){
        text += pointArray[i];
        if(i === pointArray.length-1) break;
        const transportation = isJapanPoint(pointArray[i]) === isJapanPoint(pointArray[i+1]) ? "徒歩" : "水泳";
        text += `\n|(${transportation})\n`;
        totalDays += getRequiredDays(pointArray[i], pointArray[i+1], transportation);
        usedTransportations.add(transportation);
    }
    const statusText = [...usedTransportations].map(name => `${name}: ${serviceStatus[name]}`).join("\n");
    const output = document.querySelector("output");
    const button = document.querySelector("button");
    // 「.」を文字として足し続けると更新のたびに読み上げられるため、見た目だけCSSで動かす
    const dots = document.createElement("span");
    dots.className = "dots";
    dots.ariaHidden = "true";
    dots.textContent = "...";
    output.replaceChildren("検索中", dots);
    button.disabled = true;
    const necessaryTime = 2000 + Math.random() * 3000;
    setTimeout(() => {
        output.innerText = `${text}\n\n所要時間: 約${totalDays}日(休憩・睡眠を除く)\n合計金額0円\n\n【運行情報】\n${statusText}`;
        button.disabled = false;
        button.textContent = "再検索";
    }, necessaryTime);
}
