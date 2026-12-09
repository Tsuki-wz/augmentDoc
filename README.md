# Using AugmentProxy in VSCode / IDEA — Step-by-Step Guide

## Contact

- Customer support QQ: **1345246221**
- QQ group: **1127268168**
- Email: [info@tinybuddykids.com](mailto:info@tinybuddykids.com)
- Website / sign-up: <https://www.tinybuddykids.com/>

**Prerequisite**
- Install the official Augment plugin
![](images/aug插件.png)

## 1. VSCode Guide

### 1. Open the official website

Visit:
<https://www.tinybuddykids.com/>
![](images/aug1.png)

Click **"Get Started"**.

---

### 2. Run the VSCode patch 🛑 Run the command as administrator

Follow the instructions on the **VSCode patch page**. There are two ways to run the patch:

#### Method 1 (recommended)

![](images/aug3.png)

1. Open **CMD**
2. Copy the command provided under **Method 1** on the VSCode patch page
3. Paste and run it

![](images/cmd1.png)

> If an error occurs during execution, use Method 2.

---

#### Method 2 (fallback)

1. Download the patch script file:
   - `patch_augment_windows.ps1`
2. Open **PowerShell**
3. Change to the directory containing the script
4. Run the following command:

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File ./patch_augment_windows.ps1
```

![](images/cmd2.png)

---

### 3. Restart VSCode

⚠️ **After the patch finishes, you must restart VSCode for it to take effect.**

---

### 4. Log in to AugmentProxy

1. Open the **Get Started** page on our official website

![](images/aug4.png)

2. Open the Augment plugin in VSCode and click sign

![](images/vs1.png)

3. The Aug login page pops up
- Option 1
  - Copy the URL directly, then jump to step 5
   As shown:
   ![](images/image2026.png)
- Option 2
  - After the login page opens, right-click the address bar to undo, then go to step 4

![](images/vs2.png)


4. Copy the link containing `http://auth.augmentcode.com/authorize`

5. Enter the following to log in:

- Login URL
- Card key (卡密)

![](images/vs4.png)

Once logged in, everything works normally.

Login succeeded
![](images/vs5.png)

Start using it:

![](images/vs6.png)
![](images/ACE.png)

---

## 2. IDEA Guide

- **IDEA does not need the patch**
- All other steps are **identical to VSCode**:
  1. Open the official website and go to the Get Started page
  2. Log in with the login URL and card key

---

## 3. 🛑 Important Notes

- 🛑 The patch only applies to **VSCode or other VSCode-based IDEs**
- 🛑 Run the command as administrator
- 🛑 Make sure VSCode is closed before running the patch
- 🛑 If PowerShell permissions are restricted, use Method 2 (Bypass mode)

---

# 中文说明（VsCode / IDEA 使用 AugmentProxy 操作手顺）

## 联系方式

- 客服 QQ：**1345246221**
- QQ群：**1127268168**
- 邮箱：[info@tinybuddykids.com](mailto:info@tinybuddykids.com)
- 官网 / 注册入口：<https://www.tinybuddykids.com/>

**使用前提**
- 安装官方augment插件
![](images/aug插件.png)

## 一、VsCode 使用说明

### 1. 打开官网

访问以下网址：  
https://www.tinybuddykids.com/
![](images/aug1.png)

点击 **「开始使用」**。

---

### 2. 执行 VSCode 补丁 🛑管理员身份运行命令

请按照 **VSCode 补丁页面**中的说明执行补丁，补丁有两种执行方式：

#### 方式一（推荐）

![](images/aug3.png)

1. 打开 **CMD**
2. 复制 VSCode 补丁页面中 **方式一** 提供的命令
3. 粘贴并执行该命令

![](images/cmd1.png)

> 若执行过程中出现错误，请使用方式二。

---

#### 方式二（备用）

1. 下载补丁脚本文件：
   - `patch_augment_windows.ps1`
2. 打开 **PowerShell**
3. 切换到脚本所在目录
4. 执行以下命令：

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File ./patch_augment_windows.ps1
```

![](images/cmd2.png)

---

### 3. 重启 VSCode

⚠️ **补丁执行完成后，必须重启 VSCode 才能生效。**

---

### 4. 登录 AugmentProxy

1. 进入我们官网的 **开始使用** 页面

![](images/aug4.png)

2. 打开VsCode中的augment插件，点击sign

![](images/vs1.png)

3. 弹出的aug登录页面
- 方法1
  - 可以直接复制URL，然后进入步骤5
   如图：
   ![](images/image2026.png)
- 方法2
  - 等进入登录页面后，在链接栏右键撤销，进入步骤4

![](images/vs2.png)


4. 复制带有 `http://auth.augmentcode.com/authorize`的链接

5. 输入以下信息进行登录：

- 登录 URL
- 卡密

![](images/vs4.png)

登录成功后即可正常使用。

登录成功
![](images/vs5.png)

开始使用：

![](images/vs6.png)
![](images/ACE.png)

---

## 二、IDEA 使用说明

- **IDEA 无需执行补丁**
- 其余操作步骤与 **VSCode 完全一致**：
  1. 打开官网并进入开始使用页面
  2. 输入登录 URL 和卡密进行登录

---

## 三、🛑 注意事项

- 🛑补丁仅适用于 **VSCode或者其他基于VsCode开发的IDE**
- 🛑管理员身份运行命令
- 🛑执行补丁前请确保已关闭 VSCode
- 🛑若 PowerShell 权限受限，请使用方式二（Bypass 模式）
