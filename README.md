# 🧱 Firewall Rule Builder — UFW & iptables Command Generator

A simple and powerful **web-based tool** that allows users to generate **UFW** and **iptables** firewall commands through a clean and interactive web form.  
It helps system administrators, cybersecurity learners, and network engineers quickly build firewall rules without memorizing complex syntax.

---

## 🌐 **Live Demo**  
👉 https://firewall-rulebuilder.vercel.app/

---

## 📝 **Project Overview**

The Firewall Rule Builder is designed to make firewall configuration faster and error-free.  
Users can enter parameters like protocol, port numbers, source/destination IPs, and actions through a simple web interface.  
The tool then automatically generates valid UFW and iptables commands, which can be **copied** or **downloaded** as a `.sh` script.

---

## ✨ **Features**

- 🧭 **Form-based Interface** — No need to remember syntax.  
- 🧰 **Generate Commands** — Supports both UFW and iptables.  
- 🖱 **Copy & Download** — Copy commands instantly or download as a bash script.  
- 🧼 **Input Validation** — Prevents mistakes in ports and IPs.  
- 📱 **Responsive Design** — Works smoothly on desktops and mobile.  
- ⚡ **Client-Side Only** — No backend or database required.

---

## 🛠 **Technologies Used**

- **HTML5** — Structure  
- **Tailwind CSS** — Styling & responsiveness  
- **JavaScript (ES6)** — Command generation logic  
- **Vite + React (TypeScript)** — Project setup and components  
- **Git & GitHub** — Version control and hosting

---

## 🧭 **How It Works**

1. Enter firewall rule details in the form:  
   - Protocol (TCP/UDP)  
   - Port or Port Range  
   - Source/Destination IPs  
   - Action (Allow/Deny)  
   - Direction (Inbound/Outbound)  
   - Optional comments

2. Click **“Generate Script”**.  
3. The tool generates valid UFW and iptables commands instantly.  
4. You can either **copy** the commands or **download** them as a `.sh` file.

---

## 🚀 **Installation & Local Setup**

To run the project locally:

```bash
# 1. Clone the repository
git clone https://github.com/your-username/firewall-rule-builder.git

# 2. Go into the project folder
cd firewall-rule-builder

# 3. Install dependencies
npm install

# 4. Start the development server
npm run dev
