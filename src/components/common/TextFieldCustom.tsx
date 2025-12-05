import { Visibility, VisibilityOff } from '@mui/icons-material';
import { Box, IconButton, InputAdornment, TextField } from '@mui/material';
import { useState } from 'react';
import type { SxProps, Theme } from '@mui/material';
import type { ReactElement, MouseEvent } from 'react';

interface TextFieldCustomProps {
    name?: string;
    label: string;
    value?: string;
    onChange: (e: { target: { value: string; name?: string } }) => void;
    onFocus?: () => void;
    onBlur?: (e: unknown) => void;
    error: boolean | undefined;
    helperText?: string;
    inputLabelProps?: object;
    icon?: ReactElement;
    type?: string;
    style?: SxProps<Theme>;
    blocked?: boolean;
}

const TextFieldCustom = ({
    name,
    label,
    value,
    onChange,
    onFocus,
    onBlur,
    error,
    helperText,
    inputLabelProps,
    icon,
    type,
    style,
    blocked
}: TextFieldCustomProps) => {
    const [showPassword, setShowPassword] = useState(false);

    const handleClickShowPassword = () => {
        setShowPassword(!showPassword);
    };

    const handleMouseDownPassword = (event: MouseEvent<HTMLButtonElement>) => {
        event.preventDefault();
    };
    return (
        <Box>
            <TextField
                name={name}
                type={type === 'password' ? showPassword ? 'text' : 'password' : type}
                autoComplete="off"
                fullWidth
                label={label}
                value={value}
                onChange={onChange}
                onFocus={onFocus}
                onBlur={onBlur}
                error={error}
                helperText={helperText}
                InputLabelProps={inputLabelProps}
                InputProps={{
                    startAdornment: icon && <InputAdornment position="start">{icon}</InputAdornment>,
                    endAdornment: type === 'password' ?
                        <InputAdornment position="end">
                            <IconButton
                                onClick={handleClickShowPassword}
                                onMouseDown={handleMouseDownPassword}
                                edge="end"
                            >
                                {showPassword ? <Visibility /> : <VisibilityOff />}
                            </IconButton>
                        </InputAdornment> : undefined
                }}
                disabled={blocked}
                sx={style}
            />
        </Box>
    );
};

export default TextFieldCustom;
