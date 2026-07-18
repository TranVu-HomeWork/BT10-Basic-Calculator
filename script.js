let a = Number(prompt("Nhập số thứ nhất (A):"));
let b = Number(prompt("Nhập số thứ hai (B):"));
let phepTinh = prompt("Nhập phép tính bạn muốn thực hiện (+, -, *, /):");

let ketQua;
let hopLe = true;

if (phepTinh === "+") {
  ketQua = a + b;
} else if (phepTinh === "-") {
  ketQua = a - b;
} else if (phepTinh === "*") {
  ketQua = a * b;
} else if (phepTinh === "/") {
  if (b === 0) {
    alert("Lỗi: Không thể chia một số cho 0!");
    hopLe = false;
  } else {
    ketQua = a / b;
  }
} else {
  alert("Lỗi: Phép tính không hợp lệ! Vui lòng nhập +, -, * hoặc /");
  hopLe = false;
}

if (hopLe === true) {
  let thongBao = `Kết quả của ${a} ${phepTinh} ${b} là: ${ketQua}`;

  console.log(thongBao);
  alert(thongBao);
}
