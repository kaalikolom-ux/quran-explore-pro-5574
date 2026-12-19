@echo off
setlocal EnableExtensions
chcp 65001 >nul
title Cloudflare Account Switcher ^& GitHub Auto-Ship (Amilus / Notabene / Cambridge)

set "AMILUS_DIR=C:\amilussalihat"
set "AMILUS_DIR_LOWER=c:\amilussalihat"
set "AMILUS_PROFILE=amilussalihat"
set "AMILUS_EMAIL=amilussalihat.org@gmail.com"

set "QURAN_DIR=C:\quran-explore-pro-5574"
set "QURAN_DIR_LOWER=c:\quran-explore-pro-5574"
set "NOTABENE_PROFILE=notabene"
set "NOTABENE_EMAIL=notabene.inc@gmail.com"
set "QURAN_GIT_USER=kaalikolom-ux"
set "QURAN_GIT_EMAIL=kaali.kolom@gmail.com"

set "CAMBRIDGE_PROFILE=cambridge"
set "CAMBRIDGE_EMAIL=cambridge.english.medium.coaching@gmail.com"

call :resolve_wrangler
set "CLI_MODE=0"
set "ARG2=%~2"

if "%~1"=="1" set "CLI_MODE=1" & goto :select_1
if /i "%~1"=="amilussalihat" set "CLI_MODE=1" & goto :select_1
if "%~1"=="2" set "CLI_MODE=1" & goto :select_2
if /i "%~1"=="notabene" set "CLI_MODE=1" & goto :select_2
if /i "%~1"=="quran" set "CLI_MODE=1" & goto :select_2
if "%~1"=="3" set "CLI_MODE=1" & goto :select_3
if /i "%~1"=="cambridge" set "CLI_MODE=1" & goto :select_3
if "%~1"=="7" set "CLI_MODE=1" & goto :select_7
if /i "%~1"=="status" set "CLI_MODE=1" & goto :select_7
if "%~1"=="8" set "CLI_MODE=1" & goto :select_8
if /i "%~1"=="commit" set "CLI_MODE=1" & goto :select_8
if /i "%~1"=="push" set "CLI_MODE=1" & goto :select_8
if "%~1"=="9" set "CLI_MODE=1" & goto :select_9
if /i "%~1"=="ship" set "CLI_MODE=1" & goto :select_9
if /i "%~1"=="deploy" set "CLI_MODE=1" & goto :select_9

:menu
cls
echo ============================================================================
echo   CLOUDFLARE SWITCHER ^& GITHUB AUTO-SHIP  (নম্বর লিখে Enter চাপুন)
echo ============================================================================
echo.
echo   --- Cloudflare Account Switching ---
echo   1 + Enter -^> C:\amilussalihat প্রোজেক্টে amilussalihat.org@gmail.com সেট/সুইচ
echo   2 + Enter -^> C:\quran-explore-pro-5574 প্রোজেক্টে notabene.inc@gmail.com
echo                + GitHub (kaalikolom-ux) কনফিগারেশন সেট/যাচাই
echo   3 + Enter -^> cambridge.english.medium.coaching@gmail.com সেট/বাইন্ড
echo   4 + Enter -^> কাস্টম ফোল্ডারে পছন্দের Cloudflare একাউন্ট বাইন্ড
echo   5 + Enter -^> আমিলুস / নোটাবেইন / কেমব্রিজ প্রোফাইল নতুন করে লগইন/রিফ্রেশ
echo   6 + Enter -^> Global Default একাউন্ট সুইচ (wrangler logout + login)
echo   7 + Enter -^> সব প্রোফাইল (whoami) ও Git স্ট্যাটাস একসাথে যাচাই
echo.
echo   --- GitHub Auto Commit ^& Full Cloudflare Deploy ---
echo   8 + Enter -^> [Notabene] C:\quran-explore-pro-5574 অটো Git Commit ^& Push
echo                (আগে থেকে স্টেজ না থাকলেও সব পরিবর্তন GitHub-এ পুশ হবে)
echo   9 + Enter -^> [Notabene] Full Auto Ship: Build + CF Deploy + Git Commit/Push
echo                (সিস্টেমে bun না থাকলেও Node রানার দিয়ে সম্পূর্ণ কাজ করবে)
echo  10 + Enter -^> যেকোনো প্রোজেক্টে (Amilus / Notabene / Custom) Git Commit ^& Push
echo.
echo   0 + Enter -^> বন্ধ করতে
echo ============================================================================
set "NUM="
set /p "NUM=নম্বর লিখুন [0-10] এবং Enter চাপুন: "

if "%NUM%"=="1" goto :select_1
if "%NUM%"=="2" goto :select_2
if "%NUM%"=="3" goto :select_3
if "%NUM%"=="4" goto :select_4
if "%NUM%"=="5" goto :select_5
if "%NUM%"=="6" goto :select_6
if "%NUM%"=="7" goto :select_7
if "%NUM%"=="8" goto :select_8
if "%NUM%"=="9" goto :select_9
if "%NUM%"=="10" goto :select_10
if "%NUM%"=="0" goto :eof

echo.
echo ভুল নম্বর "%NUM%" দিয়েছেন। অনুগ্রহ করে 0 থেকে 10 এর মধ্যে একটি নম্বর দিন।
pause
goto :menu

:resolve_wrangler
set "WRANGLER_BIN="
if exist "%QURAN_DIR%\node_modules\.bin\wrangler.cmd" set "WRANGLER_BIN=%QURAN_DIR%\node_modules\.bin\wrangler.cmd"
if "%WRANGLER_BIN%"=="" if exist "%AMILUS_DIR%\node_modules\.bin\wrangler.cmd" set "WRANGLER_BIN=%AMILUS_DIR%\node_modules\.bin\wrangler.cmd"
if "%WRANGLER_BIN%"=="" if exist "%CD%\node_modules\.bin\wrangler.cmd" set "WRANGLER_BIN=%CD%\node_modules\.bin\wrangler.cmd"
exit /b 0

:wrangler
if not "%WRANGLER_BIN%"=="" if exist "%WRANGLER_BIN%" (
  call "%WRANGLER_BIN%" %*
  exit /b %ERRORLEVEL%
)
call npx.cmd --yes wrangler %*
exit /b %ERRORLEVEL%

:has_profile
set "CHECK_NAME=%~1"
if exist "%APPDATA%\xdg.config\.wrangler\config\%CHECK_NAME%.toml" exit /b 0
set "TMP_PROFILES=%TEMP%\cf_profiles_%RANDOM%.txt"
call :wrangler auth list >"%TMP_PROFILES%" 2>nul
findstr /i /c:"%CHECK_NAME%" "%TMP_PROFILES%" >nul 2>&1
set "FOUND_RC=%ERRORLEVEL%"
if exist "%TMP_PROFILES%" del /q "%TMP_PROFILES%" >nul 2>&1
exit /b %FOUND_RC%

:check_dir_email
set "CHECK_DIR=%~1"
set "EXPECT_EMAIL=%~2"
set "TMP_WHO=%TEMP%\cf_who_%RANDOM%.txt"
call :wrangler --cwd "%CHECK_DIR%" whoami >"%TMP_WHO%" 2>&1
type "%TMP_WHO%"
findstr /i /c:"%EXPECT_EMAIL%" "%TMP_WHO%" >nul 2>&1
set "WHO_RC=%ERRORLEVEL%"
if exist "%TMP_WHO%" del /q "%TMP_WHO%" >nul 2>&1
exit /b %WHO_RC%

:ask_browser_flag
set "BROWSER_FLAG="
if "%CLI_MODE%"=="1" exit /b 0
echo.
echo ব্রাউজার লগইন মোড বেছে নিন:
echo   1. Auto Browser   (ডিফল্ট ব্রাউজার অটোমেটিক খুলবে — ২ মিনিটের মধ্যে Allow চাপুন)
echo   2. Link Only      (--no-browser — লিংক কপি করে অন্য Chrome প্রোফাইলে পেস্ট করুন)
set "BCHOICE="
set /p "BCHOICE=নম্বর লিখুন [1-2] (ডিফল্ট 1): "
if "%BCHOICE%"=="2" set "BROWSER_FLAG=--no-browser"
exit /b 0

:ensure_quran_git
if not exist "%QURAN_DIR%\.git" exit /b 1
pushd "%QURAN_DIR%"
for /f "delims=" %%A in ('git config --local --get user.name 2^>nul') do set "CUR_GN=%%A"
if not defined CUR_GN git config --local user.name "%QURAN_GIT_USER%"
for /f "delims=" %%A in ('git config --local --get user.email 2^>nul') do set "CUR_GE=%%A"
if not defined CUR_GE git config --local user.email "%QURAN_GIT_EMAIL%"
set "CUR_GN="
set "CUR_GE="
popd
exit /b 0

:git_auto_ship_dir
set "TARGET_GIT_DIR=%~1"
set "CUSTOM_MSG=%~2"
if not exist "%TARGET_GIT_DIR%\.git" (
  echo [ERROR] এটি কোনো Git রিপোজিটরি নয়: "%TARGET_GIT_DIR%"
  exit /b 1
)
pushd "%TARGET_GIT_DIR%"
echo.
echo ----------------------------------------------------------------------------
echo   GitHub Auto Commit ^& Push: %TARGET_GIT_DIR%
echo ----------------------------------------------------------------------------
for /f "delims=" %%R in ('git remote get-url origin 2^>nul') do echo   Remote : %%R
for /f "delims=" %%B in ('git branch --show-current 2^>nul') do set "GIT_BRANCH=%%B"
if "%GIT_BRANCH%"=="" set "GIT_BRANCH=main"
for /f "delims=" %%U in ('git config --get user.name 2^>nul') do echo   User   : %%U
for /f "delims=" %%E in ('git config --get user.email 2^>nul') do echo   Email  : %%E
echo   Branch : %GIT_BRANCH%
echo.

git status --short
echo.
if "%CUSTOM_MSG%"=="" if "%CLI_MODE%"=="0" (
  set /p "CUSTOM_MSG=Commit মেসেজ লিখুন (অটো মেসেজের জন্য সরাসরি Enter চাপুন): "
)
if not "%CUSTOM_MSG%"=="" goto :git_msg_ready
set "NOW_STR="
for /f "delims=" %%T in ('powershell -NoProfile -Command "Get-Date -Format 'yyyy-MM-dd HH:mm'" 2^>nul') do set "NOW_STR=%%T"
if "%NOW_STR%"=="" set "NOW_STR=%DATE% %TIME%"
set "CUSTOM_MSG=chore(sync): auto-commit %~nx1 updates (%NOW_STR%)"
:git_msg_ready

set "HAS_CHANGES="
for /f "delims=" %%S in ('git status --porcelain 2^>nul') do set "HAS_CHANGES=1"

if defined HAS_CHANGES (
  echo [STEP 1] সব পরিবর্তিত ফাইল স্টেজ করা হচ্ছে ^(git add -A^)...
  git add -A
  if errorlevel 1 (
    echo [ERROR] git add ব্যর্থ হয়েছে।
    popd
    exit /b 1
  )
  echo [STEP 2] Commit তৈরি হচ্ছে: "%CUSTOM_MSG%"
  git commit -m "%CUSTOM_MSG%"
  if errorlevel 1 (
    echo [ERROR] git commit ব্যর্থ হয়েছে।
    popd
    exit /b 1
  )
  set "HAS_CHANGES="
) else (
  echo [INFO] লোকাল ফোল্ডারে নতুন কোনো আনকমিটেড পরিবর্তন নেই।
)

echo [STEP 3] GitHub রিমোটে Push করা হচ্ছে ^(origin/%GIT_BRANCH%^)...
git push -u origin "%GIT_BRANCH%"
if errorlevel 1 (
  echo.
  echo [ERROR] git push ব্যর্থ হয়েছে।
  echo   সম্ভাব্য কারণ:
  echo   ১. GitHub-এ আপনার লগইন/ক্রেডেনশিয়াল নেই বা অন্য অ্যাকাউন্ট সেট করা।
  echo   ২. রিমোট ব্রাঞ্চে নতুন কমিট আছে — আগে "git pull --rebase origin %GIT_BRANCH%" চালান।
  popd
  exit /b 1
)
echo [OK] GitHub-এ সফলভাবে Commit ও Push সম্পন্ন হয়েছে!
popd
exit /b 0

:select_1
echo.
echo [1] C:\amilussalihat -^> amilussalihat.org@gmail.com সেট করা হচ্ছে...
if not exist "%AMILUS_DIR%" (
  echo [ERROR] ফোল্ডার পাওয়া যায়নি: %AMILUS_DIR%
  goto :finish_step
)
call :has_profile "%AMILUS_PROFILE%"
if errorlevel 1 goto :select_1_create
goto :select_1_activate

:select_1_create
call :ask_browser_flag
echo [INFO] ২ মিনিটের মধ্যে %AMILUS_EMAIL% দিয়ে Allow চাপুন...
call :wrangler auth create "%AMILUS_PROFILE%" %BROWSER_FLAG%
if errorlevel 1 (
  echo [ERROR] লগইন সম্পন্ন হয়নি।
  goto :finish_step
)

:select_1_activate
call :wrangler auth activate "%AMILUS_PROFILE%" "%AMILUS_DIR%"
call :wrangler auth activate "%AMILUS_PROFILE%" "%AMILUS_DIR_LOWER%" >nul 2>&1
echo.
call :check_dir_email "%AMILUS_DIR%" "%AMILUS_EMAIL%"
if %ERRORLEVEL% EQU 0 (
  echo.
  echo [OK] %AMILUS_DIR% এখন %AMILUS_EMAIL% একাউন্টে সেট করা আছে।
) else (
  echo.
  echo [WARN] %AMILUS_EMAIL% পাওয়া যায়নি। অপশন 5 দিয়ে প্রোফাইল রি-লগইন করুন।
)
goto :finish_step

:select_2
echo.
echo [2] C:\quran-explore-pro-5574 -^> notabene.inc@gmail.com + GitHub সেট করা হচ্ছে...
if not exist "%QURAN_DIR%" (
  echo [ERROR] ফোল্ডার পাওয়া যায়নি: %QURAN_DIR%
  goto :finish_step
)
call :ensure_quran_git
call :has_profile "%NOTABENE_PROFILE%"
if %ERRORLEVEL% EQU 0 (
  call :wrangler auth activate "%NOTABENE_PROFILE%" "%QURAN_DIR%"
  call :wrangler auth activate "%NOTABENE_PROFILE%" "%QURAN_DIR_LOWER%" >nul 2>&1
) else (
  call :wrangler auth deactivate "%QURAN_DIR%" >nul 2>&1
  call :wrangler auth deactivate "%QURAN_DIR_LOWER%" >nul 2>&1
)
echo.
call :check_dir_email "%QURAN_DIR%" "%NOTABENE_EMAIL%"
if %ERRORLEVEL% EQU 0 (
  echo.
  echo [OK] %QURAN_DIR% এখন Cloudflare %NOTABENE_EMAIL% একাউন্টে সক্রিয় আছে।
  call :has_profile "%NOTABENE_PROFILE%"
  if errorlevel 1 (
    echo [TIP] এটি বর্তমানে Global Default সেশনে চলছে। ভবিষ্যতে Option 6 বদলালেও
    echo       যেন এটি আলাদা থাকে, সেজন্য একবার Option 5 -^> 2 দিয়ে '%NOTABENE_PROFILE%' সেভ করে নিন।
  )
  pushd "%QURAN_DIR%"
  echo.
  echo --- Git স্ট্যাটাস ^(%QURAN_DIR%^) ---
  git status --short
  popd
  echo.
  echo [TIP] সব পরিবর্তন অটো Commit+Push করতে Option 8, আর Build+Deploy+Push করতে Option 9 দিন।
  goto :finish_step
)
echo.
echo [INFO] এই ফোল্ডারে %NOTABENE_EMAIL% পাওয়া যায়নি।
call :ask_browser_flag
echo [INFO] ২ মিনিটের মধ্যে %NOTABENE_EMAIL% দিয়ে Allow চাপুন...
call :wrangler auth create "%NOTABENE_PROFILE%" %BROWSER_FLAG%
if errorlevel 1 (
  echo [ERROR] লগইন সম্পন্ন হয়নি।
  goto :finish_step
)
call :wrangler auth activate "%NOTABENE_PROFILE%" "%QURAN_DIR%"
call :wrangler auth activate "%NOTABENE_PROFILE%" "%QURAN_DIR_LOWER%" >nul 2>&1
echo.
call :check_dir_email "%QURAN_DIR%" "%NOTABENE_EMAIL%"
goto :finish_step

:select_3
echo.
echo [3] Cambridge (%CAMBRIDGE_EMAIL%) সেট করা হচ্ছে...
call :has_profile "%CAMBRIDGE_PROFILE%"
if errorlevel 1 goto :select_3_create
echo [OK] প্রোফাইল "%CAMBRIDGE_PROFILE%" আগে থেকেই সেভ করা আছে।
goto :select_3_bind

:select_3_create
call :ask_browser_flag
echo [INFO] আগে ব্রাউজারে %CAMBRIDGE_EMAIL% লগইন আছে কিনা নিশ্চিত করে ২ মিনিটের মধ্যে Allow চাপুন...
call :wrangler auth create "%CAMBRIDGE_PROFILE%" %BROWSER_FLAG%
if errorlevel 1 (
  echo [ERROR] %CAMBRIDGE_EMAIL% লগইন সম্পন্ন হয়নি।
  goto :finish_step
)

:select_3_bind
set "CAMBRIDGE_DIR=%ARG2%"
if not "%CAMBRIDGE_DIR%"=="" goto :select_3_apply_dir
if "%CLI_MODE%"=="1" goto :select_3_saved_only
echo.
set "CAMBRIDGE_DIR="
set /p "CAMBRIDGE_DIR=কোন প্রোজেক্ট ফোল্ডারে %CAMBRIDGE_EMAIL% সেট করবেন? (পাথ দিন, অথবা শুধু প্রোফাইল সেভ রাখতে Enter চাপুন): "
if "%CAMBRIDGE_DIR%"=="" goto :select_3_saved_only

:select_3_apply_dir
set "CAMBRIDGE_DIR=%CAMBRIDGE_DIR:"=%"
if "%CAMBRIDGE_DIR%"=="." set "CAMBRIDGE_DIR=%CD%"
if not exist "%CAMBRIDGE_DIR%" (
  echo [ERROR] ফোল্ডারটি খুঁজে পাওয়া যায়নি: "%CAMBRIDGE_DIR%"
  goto :finish_step
)
call :wrangler auth activate "%CAMBRIDGE_PROFILE%" "%CAMBRIDGE_DIR%"
echo.
call :check_dir_email "%CAMBRIDGE_DIR%" "%CAMBRIDGE_EMAIL%"
if %ERRORLEVEL% EQU 0 (
  echo.
  echo [OK] "%CAMBRIDGE_DIR%" এখন %CAMBRIDGE_EMAIL% একাউন্টে সেট করা আছে।
) else (
  echo.
  echo [WARN] "%CAMBRIDGE_DIR%" ফোল্ডারে %CAMBRIDGE_EMAIL% মেলেনি। অপশন 5 দিয়ে [%CAMBRIDGE_PROFILE%] রি-লগইন করুন।
)
goto :finish_step

:select_3_saved_only
echo.
echo [OK] প্রোফাইল "%CAMBRIDGE_PROFILE%" (%CAMBRIDGE_EMAIL%) প্রস্তুত আছে।
call :wrangler auth list
goto :finish_step

:select_4
echo.
set "CUSTOM_DIR="
set /p "CUSTOM_DIR=ফোল্ডারের পুরো পাথ লিখুন (যেমন C:\my-other-app): "
if "%CUSTOM_DIR%"=="" goto :finish_step
set "CUSTOM_DIR=%CUSTOM_DIR:"=%"
if "%CUSTOM_DIR%"=="." set "CUSTOM_DIR=%CD%"
if not exist "%CUSTOM_DIR%" (
  echo [ERROR] ফোল্ডারটি খুঁজে পাওয়া যায়নি: "%CUSTOM_DIR%"
  goto :finish_step
)
echo.
echo "%CUSTOM_DIR%" ফোল্ডারের জন্য কোন একাউন্ট সেট করবেন?
echo   1. %AMILUS_PROFILE%    (%AMILUS_EMAIL%)
echo   2. %NOTABENE_PROFILE%         (%NOTABENE_EMAIL%)
echo   3. %CAMBRIDGE_PROFILE%        (%CAMBRIDGE_EMAIL%)
echo   0. মেনুতে ফিরে যান
set "ACC_CHOICE="
set /p "ACC_CHOICE=নম্বর লিখুন [0-3]: "
if "%ACC_CHOICE%"=="1" goto :select_4_amilus
if "%ACC_CHOICE%"=="2" goto :select_4_notabene
if "%ACC_CHOICE%"=="3" goto :select_4_cambridge
goto :menu

:select_4_amilus
call :has_profile "%AMILUS_PROFILE%"
if errorlevel 1 (
  call :ask_browser_flag
  call :wrangler auth create "%AMILUS_PROFILE%" %BROWSER_FLAG%
  if errorlevel 1 goto :finish_step
)
call :wrangler auth activate "%AMILUS_PROFILE%" "%CUSTOM_DIR%"
call :check_dir_email "%CUSTOM_DIR%" "%AMILUS_EMAIL%"
goto :finish_step

:select_4_notabene
call :has_profile "%NOTABENE_PROFILE%"
if %ERRORLEVEL% EQU 0 (
  call :wrangler auth activate "%NOTABENE_PROFILE%" "%CUSTOM_DIR%"
) else (
  call :wrangler auth deactivate "%CUSTOM_DIR%" >nul 2>&1
)
call :check_dir_email "%CUSTOM_DIR%" "%NOTABENE_EMAIL%"
goto :finish_step

:select_4_cambridge
call :has_profile "%CAMBRIDGE_PROFILE%"
if errorlevel 1 (
  call :ask_browser_flag
  call :wrangler auth create "%CAMBRIDGE_PROFILE%" %BROWSER_FLAG%
  if errorlevel 1 goto :finish_step
)
call :wrangler auth activate "%CAMBRIDGE_PROFILE%" "%CUSTOM_DIR%"
call :check_dir_email "%CUSTOM_DIR%" "%CAMBRIDGE_EMAIL%"
goto :finish_step

:select_5
echo.
echo কোন প্রোফাইল নতুন করে লগইন/রিফ্রেশ করবেন?
echo   1. %AMILUS_PROFILE% ^(%AMILUS_EMAIL% -^> %AMILUS_DIR%^)
echo   2. %NOTABENE_PROFILE%      ^(%NOTABENE_EMAIL% -^> %QURAN_DIR%^)
echo   3. %CAMBRIDGE_PROFILE%     ^(%CAMBRIDGE_EMAIL%^)
echo   0. মেনুতে ফিরে যান
set "SUB="
set /p "SUB=নম্বর লিখুন [0-3]: "
if "%SUB%"=="1" goto :select_5_amilus
if "%SUB%"=="2" goto :select_5_notabene
if "%SUB%"=="3" goto :select_5_cambridge
goto :menu

:select_5_amilus
call :ask_browser_flag
echo [INFO] আগে ব্রাউজারে %AMILUS_EMAIL% লগইন আছে কিনা নিশ্চিত করে ২ মিনিটের মধ্যে Allow চাপুন...
call :wrangler auth create "%AMILUS_PROFILE%" %BROWSER_FLAG%
if errorlevel 1 goto :finish_step
if exist "%AMILUS_DIR%" (
  call :wrangler auth activate "%AMILUS_PROFILE%" "%AMILUS_DIR%"
  call :wrangler auth activate "%AMILUS_PROFILE%" "%AMILUS_DIR_LOWER%" >nul 2>&1
  echo.
  call :check_dir_email "%AMILUS_DIR%" "%AMILUS_EMAIL%"
)
goto :finish_step

:select_5_notabene
call :ask_browser_flag
echo [INFO] আগে ব্রাউজারে %NOTABENE_EMAIL% লগইন আছে কিনা নিশ্চিত করে ২ মিনিটের মধ্যে Allow চাপুন...
call :wrangler auth create "%NOTABENE_PROFILE%" %BROWSER_FLAG%
if errorlevel 1 goto :finish_step
if exist "%QURAN_DIR%" (
  call :wrangler auth activate "%NOTABENE_PROFILE%" "%QURAN_DIR%"
  call :wrangler auth activate "%NOTABENE_PROFILE%" "%QURAN_DIR_LOWER%" >nul 2>&1
  echo.
  call :check_dir_email "%QURAN_DIR%" "%NOTABENE_EMAIL%"
)
goto :finish_step

:select_5_cambridge
call :ask_browser_flag
echo [INFO] আগে ব্রাউজারে %CAMBRIDGE_EMAIL% লগইন আছে কিনা নিশ্চিত করে ২ মিনিটের মধ্যে Allow চাপুন...
call :wrangler auth create "%CAMBRIDGE_PROFILE%" %BROWSER_FLAG%
if errorlevel 1 goto :finish_step
echo.
echo [OK] প্রোফাইল "%CAMBRIDGE_PROFILE%" রিফ্রেশ/যুক্ত হয়েছে।
call :wrangler auth list
goto :finish_step

:select_6
echo.
echo [6] Global Default Cloudflare একাউন্ট সুইচ (বাকি সব প্রোজেক্টের জন্য)...
call :ask_browser_flag
echo.
echo [STEP 1] আগের গ্লোবাল সেশন থেকে logout হচ্ছে...
call :wrangler logout
echo.
echo [STEP 2] এখন কাঙ্ক্ষিত একাউন্ট (%NOTABENE_EMAIL% / %CAMBRIDGE_EMAIL%) দিয়ে ২ মিনিটের মধ্যে Allow চাপুন...
call :wrangler login %BROWSER_FLAG%
if not errorlevel 1 (
  echo.
  call :wrangler whoami
)
goto :finish_step

:select_7
echo.
echo --- সেভ করা Cloudflare প্রোফাইল তালিকা (wrangler auth list) ---
call :wrangler auth list
if exist "%AMILUS_DIR%" (
  echo.
  echo --- 1. %AMILUS_DIR% ---
  call :wrangler --cwd "%AMILUS_DIR%" whoami
  pushd "%AMILUS_DIR%"
  for /f "delims=" %%R in ('git remote get-url origin 2^>nul') do echo   Git Remote : %%R
  for /f "delims=" %%U in ('git config --get user.name 2^>nul') do echo   Git User   : %%U
  popd
)
if exist "%QURAN_DIR%" (
  echo.
  echo --- 2. %QURAN_DIR% ^(%NOTABENE_EMAIL%^) ---
  call :wrangler --cwd "%QURAN_DIR%" whoami
  pushd "%QURAN_DIR%"
  for /f "delims=" %%R in ('git remote get-url origin 2^>nul') do echo   Git Remote : %%R
  for /f "delims=" %%U in ('git config --get user.name 2^>nul') do echo   Git User   : %%U
  for /f "delims=" %%E in ('git config --get user.email 2^>nul') do echo   Git Email  : %%E
  popd
)
call :has_profile "%CAMBRIDGE_PROFILE%"
if errorlevel 1 goto :select_7_cam_missing
echo.
echo --- 3. %CAMBRIDGE_PROFILE% ---
echo [OK] সেভ করা প্রোফাইল "%CAMBRIDGE_PROFILE%" - %CAMBRIDGE_EMAIL% পাওয়া গেছে।
goto :finish_step

:select_7_cam_missing
echo.
echo --- 3. %CAMBRIDGE_PROFILE% ---
echo [INFO] "%CAMBRIDGE_PROFILE%" - %CAMBRIDGE_EMAIL% এখনো লগইন করা হয়নি।
echo        যুক্ত করতে মেনু থেকে 3 চাপুন।
goto :finish_step

:select_8
echo.
echo [8] [Notabene] C:\quran-explore-pro-5574 অটো Git Commit ^& Push...
if not exist "%QURAN_DIR%" (
  echo [ERROR] ফোল্ডার পাওয়া যায়নি: %QURAN_DIR%
  goto :finish_step
)
call :ensure_quran_git
if exist "%QURAN_DIR%\scripts\ship.mjs" (
  pushd "%QURAN_DIR%"
  if "%CLI_MODE%"=="0" if "%ARG2%"=="" (
    git status --short
    echo.
    set /p "USER_MSG=Commit মেসেজ লিখুন (অটো মেসেজের জন্য সরাসরি Enter চাপুন): "
  )
  if defined USER_MSG (
    node scripts\ship.mjs --commit-only --msg "%USER_MSG%"
  ) else if not "%ARG2%"=="" (
    node scripts\ship.mjs --commit-only --msg "%ARG2%"
  ) else (
    node scripts\ship.mjs --commit-only
  )
  set "USER_MSG="
  popd
) else (
  call :git_auto_ship_dir "%QURAN_DIR%" "%ARG2%"
)
goto :finish_step

:select_9
echo.
echo [9] [Notabene] Full Auto Ship: Build + Cloudflare Deploy + Auto GitHub Commit ^& Push...
if not exist "%QURAN_DIR%" (
  echo [ERROR] ফোল্ডার পাওয়া যায়নি: %QURAN_DIR%
  goto :finish_step
)
call :ensure_quran_git
call :has_profile "%NOTABENE_PROFILE%"
if %ERRORLEVEL% EQU 0 (
  call :wrangler auth activate "%NOTABENE_PROFILE%" "%QURAN_DIR%" >nul 2>&1
  call :wrangler auth activate "%NOTABENE_PROFILE%" "%QURAN_DIR_LOWER%" >nul 2>&1
)
pushd "%QURAN_DIR%"
if exist "scripts\ship.mjs" (
  if "%CLI_MODE%"=="0" if "%ARG2%"=="" (
    git status --short
    echo.
    set /p "SHIP_MSG=Commit মেসেজ লিখুন (অটো মেসেজের জন্য সরাসরি Enter চাপুন): "
  )
  if defined SHIP_MSG (
    node scripts\ship.mjs --msg "%SHIP_MSG%"
  ) else if not "%ARG2%"=="" (
    node scripts\ship.mjs --msg "%ARG2%"
  ) else (
    node scripts\ship.mjs
  )
  set "SHIP_MSG="
) else (
  echo [ERROR] scripts\ship.mjs পাওয়া যায়নি।
)
popd
goto :finish_step

:select_10
echo.
echo কোন প্রোজেক্টে Git Commit ^& Push করবেন?
echo   1. Amilus Salihat    ^(%AMILUS_DIR%^)
echo   2. Quran Explore Pro ^(%QURAN_DIR%^)
echo   3. Custom Folder
echo   0. মেনুতে ফিরে যান
set "GCHOICE="
set /p "GCHOICE=নম্বর লিখুন [0-3]: "
if "%GCHOICE%"=="1" goto :select_10_amilus
if "%GCHOICE%"=="2" goto :select_10_quran
if "%GCHOICE%"=="3" goto :select_10_custom
goto :menu

:select_10_amilus
call :git_auto_ship_dir "%AMILUS_DIR%" "%ARG2%"
goto :finish_step

:select_10_quran
call :ensure_quran_git
call :git_auto_ship_dir "%QURAN_DIR%" "%ARG2%"
goto :finish_step

:select_10_custom
set "GDIR="
set /p "GDIR=ফোল্ডারের পাথ দিন: "
if "%GDIR%"=="" goto :finish_step
set "GDIR=%GDIR:"=%"
call :git_auto_ship_dir "%GDIR%" "%ARG2%"
goto :finish_step

:finish_step
echo.
if "%CLI_MODE%"=="1" (
  endlocal
  exit /b 0
)
pause
goto :menu
